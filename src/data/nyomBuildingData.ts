// Données réelles du bâtiment NYOM basées sur le tableau technique
import { Building, Room, LightDevice, ModbusDevice } from '../types/realDomotique';

export const nyomBuildingData: Building = {
  id: 'NYOM',
  name: 'TA MAISON CONNECTÉE',
  levels: {
    RDC: [
      {
        id: 'INTER-1',
        name: 'SALON',
        level: 'RDC',
        area: 35,
        devices: [
          {
            id: 'salon-lustre',
            name: 'LUSTRE',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-5',
              relayNumber: 'RLY-2-3',
              ictType: 'VV5(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'salon-clim1',
            name: 'CLIM SPLIT1',
            type: 'climate',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-6',
              relayNumber: 'RLY-2-4',
              ictType: 'VV6(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            temperature: 22
          },
          {
            id: 'salon-spots',
            name: 'SPOTS',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-3',
              relayNumber: 'RLY-2-2',
              ictType: 'SA',
              raccordement: '',
              statSA: '1',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'salon-volet1',
            name: 'VOLET 1',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-7',
              relayNumber: 'RLY-2-5',
              ictType: 'VV7(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          },
          {
            id: 'salon-volet2',
            name: 'VOLET 2',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-8',
              relayNumber: 'RLY-2-6',
              ictType: 'VV8(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          },
          {
            id: 'salon-applique1',
            name: 'APPLIQUE 1',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-9',
              relayNumber: 'RLY-2-7',
              ictType: 'VV9(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'salon-applique2',
            name: 'APPLIQUE 2',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.11',
              coilAddress: 'DE-10',
              relayNumber: 'RLY-2-8',
              ictType: 'VV10(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false
          }
        ],
        totalDevices: 7,
        devicesOn: 0
      },
      {
        id: 'INTER-7',
        name: 'CUISINE',
        level: 'RDC',
        area: 25,
        devices: [
          {
            id: 'cuisine-lustre',
            name: 'LUSTRE',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-0',
              relayNumber: 'RLY-3-11',
              ictType: 'SA',
              raccordement: '',
              statSA: '11',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'cuisine-spots',
            name: 'SPOTS',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-1',
              relayNumber: 'RLY-3-12',
              ictType: 'SA',
              raccordement: '',
              statSA: '12',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'cuisine-clim',
            name: 'CLIM SPLIT',
            type: 'climate',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-2',
              relayNumber: 'RLY-3-13',
              ictType: 'VV2(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            temperature: 22
          },
          {
            id: 'cuisine-volet1',
            name: 'VOLET 1',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-3',
              relayNumber: 'RLY-3-14',
              ictType: 'VV3(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          },
          {
            id: 'cuisine-volet2',
            name: 'VOLET 2',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-4',
              relayNumber: 'RLY-3-15',
              ictType: 'VV4(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          },
          {
            id: 'cuisine-bande-led',
            name: 'BANDE LED',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-5',
              relayNumber: 'RLY-3-16',
              ictType: 'VV5(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'cuisine-applique',
            name: 'APPLIQUE',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.4',
              coilAddress: 'DE-6',
              relayNumber: 'RLY-3-17',
              ictType: 'VV6(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false
          }
        ],
        totalDevices: 7,
        devicesOn: 0
      }
    ],
    ETAGE: [
      {
        id: 'INTER-22',
        name: 'CHAMBRE 1',
        level: 'ETAGE',
        area: 20,
        devices: [
          {
            id: 'chambre1-lustre',
            name: 'LUSTRE',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.15',
              coilAddress: 'DE-6',
              relayNumber: 'RLY-2-31',
              ictType: 'SA',
              raccordement: '',
              statSA: '18',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'chambre1-spots',
            name: 'SPOTS',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.15',
              coilAddress: 'DE-7',
              relayNumber: 'RLY-5-1',
              ictType: 'SA',
              raccordement: '',
              statSA: '19',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'chambre1-clim',
            name: 'CLIM SPLIT',
            type: 'climate',
            modbus: {
              rtuAddress: 'RTU-1.O.1.15',
              coilAddress: 'DE-8',
              relayNumber: 'RLY-5-2',
              ictType: 'VV8(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            temperature: 22
          },
          {
            id: 'chambre1-volet',
            name: 'VOLET',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.15',
              coilAddress: 'DE-9',
              relayNumber: 'RLY-5-3',
              ictType: 'VV9(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          }
        ],
        totalDevices: 4,
        devicesOn: 0
      }
    ],
    SOUS_SOL: [
      {
        id: 'INTER-35',
        name: 'SALLE DE CINE',
        level: 'SOUS_SOL',
        area: 30,
        devices: [
          {
            id: 'cinema-spots',
            name: 'SPOTS CINEMA',
            type: 'light',
            modbus: {
              rtuAddress: 'RTU-1.O.1.9',
              coilAddress: 'DE-9',
              relayNumber: 'RLY-5-31',
              ictType: 'SA',
              raccordement: '',
              statSA: '18',
              status: 'OK'
            },
            isOn: false
          },
          {
            id: 'cinema-clim',
            name: 'CLIM SPLIT',
            type: 'climate',
            modbus: {
              rtuAddress: 'RTU-1.O.1.9',
              coilAddress: 'DE-10',
              relayNumber: 'RLY-4-1',
              ictType: 'VV10(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            temperature: 22
          },
          {
            id: 'cinema-volet1',
            name: 'VOLET 1',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.9',
              coilAddress: 'DE-11',
              relayNumber: 'RLY-4-2',
              ictType: 'VV11(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          },
          {
            id: 'cinema-volet2',
            name: 'VOLET 2',
            type: 'shutter',
            modbus: {
              rtuAddress: 'RTU-1.O.1.9',
              coilAddress: 'DE-12',
              relayNumber: 'RLY-4-3',
              ictType: 'VV12(1)',
              raccordement: '',
              status: 'OK'
            },
            isOn: false,
            position: 0
          }
        ],
        totalDevices: 4,
        devicesOn: 0
      }
    ]
  },
  totalRooms: 4, // Pour cet exemple, nous avons 4 pièces
  totalDevices: 22 // Total des appareils dans ces 4 pièces
};

// Fonction pour calculer les statistiques en temps réel
export const calculateBuildingStats = (building: Building) => {
  let totalDevices = 0;
  let totalDevicesOn = 0;
  let totalRooms = 0;

  Object.values(building.levels).forEach(level => {
    level.forEach(room => {
      totalRooms++;
      totalDevices += room.devices.length;
      totalDevicesOn += room.devices.filter(device => device.isOn).length;
    });
  });

  return {
    totalRooms,
    totalDevices,
    totalDevicesOn
  };
};
