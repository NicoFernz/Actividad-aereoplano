// ==================== CLASES BASE ====================

export class Turbina {
    private numTurbinas: number = 0;
    public constructor(n: number) {
        this.numTurbinas = n;
    }
    public ToString() {
        return this.numTurbinas + " Turbina/s";
    }
}

export class Helice {
    private numHelices: number = 0;
    public constructor(n: number) {
        this.numHelices = n;
    }
    public ToString() {
        return this.numHelices + " hélice/s";
    }
}

export class TrendeAterrizaje {
    private numNeumaticos: number = 0;
    private numAmortiguadores: number = 0;
    private fijoRetractil: boolean = false;
    public constructor(a: number, b: number, c: boolean) {
        this.numNeumaticos = a;
        this.numAmortiguadores = b;
        this.fijoRetractil = c;
    }
    public ToString() {
        let mensaje: string = "Tren de Aterrizaje compuesto por: ";
        if (this.fijoRetractil) {
            mensaje += " con Retractil fijo, ";
        }
        mensaje += this.numNeumaticos + " neumáticos, " + this.numAmortiguadores + " amortiguadores ";
        return mensaje;
    }
}

export class Cubierta {
    private cabinaTripulacion: boolean = false;
    private cabinaVuelo: boolean = false;
    private sistemaEmergencia: boolean = false;
    private numTanquesCombustible: number = 0;
    private numPuertasSalidas: number = 0;
    public constructor(pCabinaTripulacion: boolean, pCabinaVuelo: boolean, pSistemaEmergencia: boolean, pTanquesCombustible: number, pPuertasSalida: number) {
        this.cabinaTripulacion = pCabinaTripulacion;
        this.cabinaVuelo = pCabinaVuelo;
        this.sistemaEmergencia = pSistemaEmergencia;
        this.numTanquesCombustible = pTanquesCombustible;
        this.numPuertasSalidas = pPuertasSalida;
    }

    public ToString() {
        let mensaje = "Cubierta compuesta de: ";
        if (this.cabinaVuelo) {
            mensaje += " Cubierta de Vuelo, ";
        }
        if (this.cabinaTripulacion) {
            mensaje += " Cubierta de Tripulación, ";
        }
        if (this.sistemaEmergencia) {
            mensaje += " Sistema de Emergencia, ";
        }
        mensaje += this.numTanquesCombustible + " Tanques de Combustible, ";
        mensaje += this.numPuertasSalidas + " Puertas de Salida.";
        return mensaje;
    }
}

export class Alas {
    private numAlasFrente: number = 0;
    private numAlasCola: number = 0;
    public constructor(mAlasFrente: number, nAlasCola: number) {
        this.numAlasFrente = mAlasFrente;
        this.numAlasCola = nAlasCola;
    }

    public ToString() {
        return "Alas Frontales: " + this.numAlasFrente + " Alas Posteriores: " + this.numAlasCola;
    }
}

//  ASOCIACIÓN SIMPLE 
// Clase Aerolínea para demostrar asociación simple
export class Aerolinea {
    private nombre: string;
    private codigoIATA: string;

    public constructor(nombre: string, codigo: string) {
        this.nombre = nombre;
        this.codigoIATA = codigo;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public ToString() {
        return `Aerolínea: ${this.nombre} (${this.codigoIATA})`;
    }
}

//  AGREGACIÓN 
// Clase Tripulación para demostrar agregación
export class Tripulacion {
    private numPilotos: number;
    private numAzafatas: number;

    public constructor(pilotos: number, azafatas: number) {
        this.numPilotos = pilotos;
        this.numAzafatas = azafatas;
    }

    public ToString() {
        return `Tripulación: ${this.numPilotos} pilotos, ${this.numAzafatas} azafatas`;
    }
}

//  COMPOSICIÓN 
// Clase Aeroplano base con COMPOSICIÓN
export class Aeroplano {
    protected helice: Helice;
    protected trenAterrizaje: TrendeAterrizaje;
    protected alas: Alas;
    protected cubierta: Cubierta;
    // ASOCIACIÓN SIMPLE con Aerolínea
    protected aerolinea: Aerolinea | null = null;
    // AGREGACIÓN con Tripulación (puede existir sin el avión)
    protected tripulacion: Tripulacion | null = null;

    constructor(phelice: Helice, pTrenAterrizaje: TrendeAterrizaje, pAlas: Alas, pCubierta: Cubierta) {
        this.helice = phelice;
        this.trenAterrizaje = pTrenAterrizaje;
        this.alas = pAlas;
        this.cubierta = pCubierta;
    }

    // Métodos para asociación simple
    public asignarAerolinea(aerolinea: Aerolinea): void {
        this.aerolinea = aerolinea;
    }

    // Métodos para agregación
    public asignarTripulacion(tripulacion: Tripulacion): void {
        this.tripulacion = tripulacion;
    }

    public ToString() {
        let mensaje = "\n=== COMPOSICIÓN ===\nAeroplano compuesto por: \n";
        mensaje += "  - " + this.helice.ToString() + "\n";
        mensaje += "  - " + this.alas.ToString() + "\n";
        mensaje += "  - " + this.trenAterrizaje.ToString() + "\n";
        mensaje += "  - " + this.cubierta.ToString() + "\n";

        if (this.aerolinea) {
            mensaje += "\n=== ASOCIACIÓN SIMPLE ===\n  - " + this.aerolinea.ToString() + "\n";
        }

        if (this.tripulacion) {
            mensaje += "\n=== AGREGACIÓN ===\n  - " + this.tripulacion.ToString() + "\n";
        }

        return mensaje;
    }
}

//  HERENCIA 
// Clase AeropLanoComercial hereda de Aeroplano
export class AeropLanoComercial extends Aeroplano {
    private capacidadPasajeros: number;
    private numMotores: number;

    public constructor(phelice: Helice, pTrenAterrizaje: TrendeAterrizaje, pAlas: Alas, pCubierta: Cubierta, capacidad: number, motores: number) {
        super(phelice, pTrenAterrizaje, pAlas, pCubierta);
        this.capacidadPasajeros = capacidad;
        this.numMotores = motores;
    }

    public ToString() {
        let mensaje = super.ToString();
        mensaje += "\n=== HERENCIA: Aeroplano Comercial ===\n";
        mensaje += `  - Capacidad de pasajeros: ${this.capacidadPasajeros}\n`;
        mensaje += `  - Número de motores: ${this.numMotores}\n`;
        return mensaje;
    }
}

// Clase AeropLanoMilitar hereda de Aeroplano
export class AeropLanoMilitar extends Aeroplano {
    private sistemaArmas: boolean;
    private velocidadMaxima: number;

    public constructor(phelice: Helice, pTrenAterrizaje: TrendeAterrizaje, pAlas: Alas, pCubierta: Cubierta, sistemaArmas: boolean, velocidad: number) {
        super(phelice, pTrenAterrizaje, pAlas, pCubierta);
        this.sistemaArmas = sistemaArmas;
        this.velocidadMaxima = velocidad;
    }

    public ToString() {
        let mensaje = super.ToString();
        mensaje += "\n=== HERENCIA: Aeroplano Militar ===\n";
        mensaje += `  - Sistema de armas: ${this.sistemaArmas ? "Sí" : "No"}\n`;
        mensaje += `  - Velocidad máxima: ${this.velocidadMaxima} km/h\n`;
        return mensaje;
    }
}

//  PRUEBAS 

// Crear componentes (COMPOSICIÓN)
let helice: Helice = new Helice(3);
let trenAterrizaje: TrendeAterrizaje = new TrendeAterrizaje(2, 3, true);
let alas: Alas = new Alas(2, 3);
let cubierta: Cubierta = new Cubierta(true, true, true, 4, 4);

// Crear asociación simple (Aerolínea)
let iberia: Aerolinea = new Aerolinea("Iberia", "IB");

// Crear agregación (Tripulación)
let tripulacion: Tripulacion = new Tripulacion(3, 6);

// Prueba 1: Aeroplano Comercial con todas las asociaciones
console.log("========== AEROPLANO COMERCIAL ==========");
let avionComercial: AeropLanoComercial = new AeropLanoComercial(helice, trenAterrizaje, alas, cubierta, 180, 2);
avionComercial.asignarAerolinea(iberia);
avionComercial.asignarTripulacion(tripulacion);
console.log(avionComercial.ToString());

// Prueba 2: Aeroplano Militar
console.log("\n========== AEROPLANO MILITAR ==========");
let avionMilitar: AeropLanoMilitar = new AeropLanoMilitar(new Helice(4), new TrendeAterrizaje(3, 4, false), new Alas(3, 2), new Cubierta(false, true, true, 3, 2), true, 2500);
let ejercito: Aerolinea = new Aerolinea("Fuerzas Aéreas", "FA");
avionMilitar.asignarAerolinea(ejercito);
console.log(avionMilitar.ToString());

// Prueba 3: Aeroplano sin tripulación (Agregación opcional)
console.log("\n========== AEROPLANO SIN TRIPULACIÓN ASIGNADA ==========");
let avionBasico: Aeroplano = new Aeroplano(helice, trenAterrizaje, alas, cubierta);
avionBasico.asignarAerolinea(iberia);
console.log(avionBasico.ToString());
