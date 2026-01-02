// Types pour l'application de domotique

export interface Light {
  id: string;
  name: string;
  isOn: boolean;
  brightness: number;
  type: 'led' | 'halogen' | 'fluorescent' | 'incandescent';
  wattage: number;
  color?: string; // Pour les LED RGB
  lastUsed?: Date;
}

export interface Room {
  id: string;
  name: string;
  lights: Light[];
  area: number; // m²
  type: 'living' | 'bedroom' | 'kitchen' | 'bathroom' | 'corridor' | 'office';
  floor: number;
}

export interface Apartment {
  id: string;
  name: string;
  rooms: Room[];
  address: string;
  floor: number;
  building: string;
  owner: string;
  totalArea: number;
}

export interface Building {
  id: string;
  name: string;
  address: string;
  apartments: Apartment[];
  totalFloors: number;
  yearBuilt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  apartmentId: string;
  role: 'owner' | 'tenant' | 'admin';
  permissions: string[];
}

export interface LightCommand {
  lightId: string;
  roomId: string;
  apartmentId: string;
  action: 'turnOn' | 'turnOff' | 'toggle' | 'setBrightness';
  value?: number; // Pour la luminosité
  timestamp: Date;
  userId: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  conditions: AutomationCondition[];
  actions: AutomationAction[];
  isActive: boolean;
  schedule?: Schedule;
}

export interface AutomationCondition {
  type: 'time' | 'motion' | 'light' | 'temperature' | 'presence';
  value: any;
  operator: 'equals' | 'greater' | 'less' | 'between';
}

export interface AutomationAction {
  type: 'turnOn' | 'turnOff' | 'setBrightness' | 'setColor';
  target: string; // ID de la lumière ou pièce
  value: any;
}

export interface Schedule {
  days: number[]; // 0-6 (Dimanche-Samedi)
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  timezone: string;
}

export interface EnergyUsage {
  lightId: string;
  apartmentId: string;
  date: Date;
  duration: number; // minutes
  energy: number; // kWh
  cost: number; // euros
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  userId: string;
}
