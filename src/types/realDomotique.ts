// Types pour votre système de domotique réel avec Modbus RTU Robuste A 5189

export interface ModbusDevice {
  rtuAddress: string;        // Ex: "RTU-1.O.1.11"
  coilAddress: string;       // Ex: "DE-5"
  relayNumber: string;       // Ex: "RLY-2-3"
  ictType: string;           // Ex: "VV5(1)", "SA", "MA1(2)"
  raccordement: string;      // Ex: "1", "2", "32"
  statSA?: string;           // Ex: "1", "5", "7"
  status: 'OK' | 'ERROR' | 'UNKNOWN';
  // Nouvelles propriétés du tableau de configuration
  itemNumber: string;        // Ex: "1.1", "1.2", "2.1"
  designation: string;       // Ex: "LUSTRE", "SPOTS", "CLIM SPLIT"
  modbusA1051: string;       // Ex: "RTU-L.O.1.11"
  addressRTU: string;        // Ex: "DI-6", "DI-4"
  ict: string;               // Ex: "R" ou vide
  racc: string;              // Ex: "VV5(1)", "SA", "MA1(1)"
  statSAValue?: number;      // Valeur numérique du STAT SA
  statSAColor?: 'blue' | 'teal' | 'green' | 'red' | 'orange' | 'none'; // Couleur du STAT SA
  okStatus?: 'OK' | 'N' | 'NOK' | null; // Statut OK
  funcStatus?: 'OK' | 'NOK' | null; // Statut FoncT%
}

export interface LightDevice {
  id: string;                // Identifiant unique
  name: string;              // Ex: "LUSTRE", "SPOTS", "BANDE LED"
  type: 'light' | 'climate' | 'shutter' | 'appliance';
  modbus: ModbusDevice;
  isOn: boolean;
  brightness?: number;        // Pour les variateurs
  temperature?: number;       // Pour la climatisation
  position?: number;         // Pour les volets (0-100%)
}

export interface Room {
  id: string;                // Ex: "INTER-1", "INTER-7"
  name: string;              // Ex: "SALON", "CUISINE"
  level: 'RDC' | 'ETAGE' | 'SOUS_SOL';
  area?: number;             // Surface en m²
  devices: LightDevice[];
  totalDevices: number;
  devicesOn: number;
}

export interface Building {
  id: 'NYOM';
  name: 'TA MAISON CONNECTÉE';
  levels: {
    RDC: Room[];
    ETAGE: Room[];
    SOUS_SOL: Room[];
  };
  totalRooms: number;
  totalDevices: number;
}

export interface ModbusCommand {
  deviceId: string;
  action: 'turnOn' | 'turnOff' | 'toggle' | 'setBrightness' | 'setTemperature' | 'setPosition';
  value?: number;
  timestamp: Date;
  userId: string;
}

export interface ModbusResponse {
  success: boolean;
  deviceId: string;
  newState: any;
  timestamp: Date;
  error?: string;
}

// Configuration Modbus RTU
export interface ModbusConfig {
  host: string;              // IP du contrôleur Modbus
  port: number;              // Port Modbus (généralement 502)
  timeout: number;           // Timeout en ms
  retries: number;           // Nombre de tentatives
}

// Statut en temps réel
export interface RealTimeStatus {
  roomId: string;
  deviceId: string;
  isOnline: boolean;
  lastSeen: Date;
  currentState: any;
}
