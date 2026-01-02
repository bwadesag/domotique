// Données de configuration pour l'étage et le sous-sol du bâtiment NYOM
import { Room, LightDevice } from '../types/realDomotique';

// Fonction pour créer un appareil avec toutes les données du tableau de configuration
const createConfiguredDevice = (
  id: string,
  name: string,
  type: 'light' | 'climate' | 'shutter' | 'appliance',
  itemNumber: string,
  designation: string,
  modbusA1051: string,
  addressRTU: string,
  relayNumber: string,
  ict: string,
  racc: string,
  statSAValue?: number,
  statSAColor?: 'blue' | 'teal' | 'green' | 'red' | 'orange' | 'none',
  okStatus?: 'OK' | 'N' | 'NOK' | null,
  funcStatus?: 'OK' | 'NOK' | null,
  additionalProps: any = {}
): LightDevice => ({
  id,
  name,
  type,
  modbus: {
    rtuAddress: modbusA1051,
    coilAddress: addressRTU,
    relayNumber,
    ictType: racc,
    raccordement: ict,
    statSA: statSAValue?.toString(),
    status: okStatus === 'OK' ? 'OK' : 'ERROR',
    itemNumber,
    designation,
    modbusA1051,
    addressRTU,
    ict,
    racc,
    statSAValue,
    statSAColor,
    okStatus,
    funcStatus
  },
  isOn: false,
  ...additionalProps
});

// Fonction pour créer une pièce avec les données de configuration
const createConfiguredRoom = (
  id: string,
  name: string,
  level: 'RDC' | 'ETAGE' | 'SOUS_SOL',
  area: number,
  devices: LightDevice[]
): Room => ({
  id,
  name,
  level,
  area,
  devices,
  totalDevices: devices.length,
  devicesOn: 0
});

// Données de l'ÉTAGE
export const etageRooms: Room[] = [
  // INTER 18: SALLE D'ETUDE
  createConfiguredRoom('INTER-18', 'SALLE D\'ETUDE', 'ETAGE', 22, [
    createConfiguredDevice('etude-lustre', 'LUSTRE', 'light', '18.1', 'LUSTRE', 'RTU-L.O.1.14', 'DI-7', 'RLY-2-19', '', 'SA', 6, 'teal', 'OK', 'OK'),
    createConfiguredDevice('etude-spots', 'SPOTS', 'light', '18.2', 'SPOTS', 'RTU-L.O.1.14', 'DI-8', 'RLY-2-20', '', 'SA', 7, 'teal', 'OK', 'OK'),
    createConfiguredDevice('etude-clim', 'CLIM SPLIT', 'climate', '18.3', 'CLIM SPLIT', 'RTU-L.O.1.14', 'DI-9', 'RLY-2-21', 'R', 'VV7(1)', 8, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('etude-volet', 'VOLET', 'shutter', '18.4', 'VOLET', 'RTU-L.O.1.14', 'DI-10', 'RLY-2-22', 'R', 'VV8(1)', 9, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 19: SALLE DE PRIERE
  createConfiguredRoom('INTER-19', 'SALLE DE PRIERE', 'ETAGE', 18, [
    createConfiguredDevice('priere-spots', 'SPOTS', 'light', '19.1', 'SPOTS', 'RTU-L.O.1.14', 'DI-6', 'RLY-2-21', '', 'SA', 8, 'teal', 'OK', 'OK'),
    createConfiguredDevice('priere-clim', 'CLIM SPLIT', 'climate', '19.2', 'CLIM SPLIT', 'RTU-L.O.1.14', 'DI-7', 'RLY-2-22', 'R', 'VV7(2)', 10, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('priere-volet1', 'VOLET 1', 'shutter', '19.3', 'VOLET 1', 'RTU-L.O.1.14', 'DI-8', 'RLY-2-23', 'R', 'VV8(2)', 11, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('priere-volet2', 'VOLET 2', 'shutter', '19.4', 'VOLET 2', 'RTU-L.O.1.14', 'DI-9', 'RLY-2-24', 'R', 'VV9(2)', 12, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 20: BALCON TERRASSE
  createConfiguredRoom('INTER-20', 'BALCON TERRASSE', 'ETAGE', 25, [
    createConfiguredDevice('balcon-hublots', 'HUBLOTS BALCON', 'light', '20.1', 'HUBLOTS BALCON', 'RTU-L.O.1.9', 'DI-10', 'RLY-2-24', '', 'SA', 11, 'teal', 'OK', 'OK'),
    createConfiguredDevice('balcon-spots', 'SPOTS', 'light', '20.2', 'SPOTS', 'RTU-L.O.1.9', 'DI-11', 'RLY-2-25', '', 'SA', 12, 'teal', 'OK', 'OK'),
    createConfiguredDevice('balcon-clim', 'CLIM SPLIT', 'climate', '20.3', 'CLIM SPLIT', 'RTU-L.O.1.9', 'DI-12', 'RLY-2-26', 'R', 'VV16(1)', 13, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('balcon-volet1', 'VOLET 1', 'shutter', '20.4', 'VOLET 1', 'RTU-L.O.1.9', 'DI-13', 'RLY-2-27', 'R', 'VV17(1)', 14, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('balcon-volet2', 'VOLET 2', 'shutter', '20.5', 'VOLET 2', 'RTU-L.O.1.9', 'DI-14', 'RLY-2-28', 'R', 'VV18(1)', 15, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('balcon-applique', 'APPLIQUE', 'light', '20.6', 'APPLIQUE', 'RTU-L.O.1.9', 'DI-15', 'RLY-2-29', 'R', 'VV19(1)', 16, 'green', 'OK', 'OK'),
    createConfiguredDevice('balcon-bande-led', 'BANDE LED', 'light', '20.7', 'BANDE LED', 'RTU-L.O.1.9', 'DI-16', 'RLY-2-30', 'R', 'VV20(1)', 17, 'green', 'OK', 'OK')
  ]),

  // INTER 21: ESCALIER
  createConfiguredRoom('INTER-21', 'ESCALIER', 'ETAGE', 12, [
    createConfiguredDevice('escalier-etage-lustre', 'LUSTRE', 'light', '21.1', 'LUSTRE', 'RTU-L.O.1.13', 'DI-3', 'RLY-2-29', '', 'SA', 16, 'teal', 'OK', 'OK'),
    createConfiguredDevice('escalier-etage-spots', 'SPOTS', 'light', '21.2', 'SPOTS', 'RTU-L.O.1.13', 'DI-4', 'RLY-2-30', '', 'SA', 17, 'teal', 'OK', 'OK'),
    createConfiguredDevice('escalier-etage-clim', 'CLIM SPLIT', 'climate', '21.3', 'CLIM SPLIT', 'RTU-L.O.1.13', 'DI-5', 'RLY-2-31', 'R', 'VV21(1)', 18, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('escalier-etage-volet', 'VOLET', 'shutter', '21.4', 'VOLET', 'RTU-L.O.1.13', 'DI-6', 'RLY-2-32', 'R', 'VV22(1)', 19, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 22: CHAMBRE 1
  createConfiguredRoom('INTER-22', 'CHAMBRE 1', 'ETAGE', 20, [
    createConfiguredDevice('chambre1-lustre', 'LUSTRE', 'light', '22.1', 'LUSTRE', 'RTU-L.O.1.15', 'DI-6', 'RLY-2-31', '', 'SA', 18, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre1-spots', 'SPOTS', 'light', '22.2', 'SPOTS', 'RTU-L.O.1.15', 'DI-7', 'RLY-5-1', '', 'SA', 19, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre1-clim', 'CLIM SPLIT', 'climate', '22.3', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-8', 'RLY-5-2', 'R', 'VV8(1)', 20, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre1-volet', 'VOLET', 'shutter', '22.4', 'VOLET', 'RTU-L.O.1.15', 'DI-9', 'RLY-5-3', 'R', 'VV9(1)', 21, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 23: CHAMBRE 2
  createConfiguredRoom('INTER-23', 'CHAMBRE 2', 'ETAGE', 18, [
    createConfiguredDevice('chambre2-lustre', 'LUSTRE', 'light', '23.1', 'LUSTRE', 'RTU-L.O.1.15', 'DI-2', 'RLY-5-2', '', 'SA', 21, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre2-spots', 'SPOTS', 'light', '23.2', 'SPOTS', 'RTU-L.O.1.15', 'DI-3', 'RLY-5-3', '', 'SA', 22, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre2-clim', 'CLIM SPLIT', 'climate', '23.3', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-4', 'RLY-5-4', 'R', 'VV10(1)', 23, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre2-volet', 'VOLET', 'shutter', '23.4', 'VOLET', 'RTU-L.O.1.15', 'DI-5', 'RLY-5-5', 'R', 'VV11(1)', 24, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 24: SEJOUR
  createConfiguredRoom('INTER-24', 'SEJOUR', 'ETAGE', 32, [
    createConfiguredDevice('sejour-lustre', 'LUSTRE', 'light', '24.1', 'LUSTRE', 'RTU-L.O.1.9', 'DI-6', 'RLY-5-5', '', 'SA', 24, 'teal', 'OK', 'OK'),
    createConfiguredDevice('sejour-spots', 'SPOTS', 'light', '24.2', 'SPOTS', 'RTU-L.O.1.9', 'DI-7', 'RLY-5-6', '', 'SA', 25, 'teal', 'OK', 'OK'),
    createConfiguredDevice('sejour-clim', 'CLIM SPLIT', 'climate', '24.3', 'CLIM SPLIT', 'RTU-L.O.1.9', 'DI-8', 'RLY-5-7', 'R', 'VV12(1)', 26, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('sejour-volet', 'VOLET', 'shutter', '24.4', 'VOLET', 'RTU-L.O.1.9', 'DI-9', 'RLY-5-8', 'R', 'VV13(1)', 27, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 25: SALLE DE JEUX
  createConfiguredRoom('INTER-25', 'SALLE DE JEUX', 'ETAGE', 28, [
    createConfiguredDevice('jeux-lustre', 'LUSTRE', 'light', '25.1', 'LUSTRE', 'RTU-L.O.1.9', 'DI-15', 'RLY-5-8', '', 'SA', 27, 'teal', 'OK', 'OK'),
    createConfiguredDevice('jeux-spots', 'SPOTS', 'light', '25.2', 'SPOTS', 'RTU-L.O.1.9', 'DI-16', 'RLY-5-9', '', 'SA', 28, 'teal', 'OK', 'OK'),
    createConfiguredDevice('jeux-clim', 'CLIM SPLIT', 'climate', '25.3', 'CLIM SPLIT', 'RTU-L.O.1.9', 'DI-17', 'RLY-5-10', 'R', 'VV14(1)', 29, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('jeux-volet', 'VOLET', 'shutter', '25.4', 'VOLET', 'RTU-L.O.1.9', 'DI-18', 'RLY-5-11', 'R', 'VV15(1)', 30, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 26: WC COULOIR
  createConfiguredRoom('INTER-26', 'WC COULOIR', 'ETAGE', 8, [
    createConfiguredDevice('wc-etage-spots', 'SPOTS WC', 'light', '26.1', 'SPOTS WC', 'RTU-L.O.1.15', 'DI-13', 'RLY-5-10', '', 'SA', 29, 'teal', 'OK', 'OK'),
    createConfiguredDevice('wc-etage-clim', 'CLIM SPLIT', 'climate', '26.2', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-14', 'RLY-5-11', 'R', 'VV16(1)', 31, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('wc-etage-volet', 'VOLET', 'shutter', '26.3', 'VOLET', 'RTU-L.O.1.15', 'DI-15', 'RLY-5-12', 'R', 'VV17(1)', 32, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('wc-etage-applique', 'APPLIQUE', 'light', '26.4', 'APPLIQUE', 'RTU-L.O.1.15', 'DI-16', 'RLY-5-13', 'R', 'VV18(1)', 33, 'green', 'OK', 'OK')
  ]),

  // INTER 27: CHAMBRE 3
  createConfiguredRoom('INTER-27', 'CHAMBRE 3', 'ETAGE', 18, [
    createConfiguredDevice('chambre3-lustre', 'LUSTRE', 'light', '27.1', 'LUSTRE', 'RTU-L.O.1.15', 'DI-8', 'RLY-5-12', '', 'SA', 31, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre3-spots', 'SPOTS', 'light', '27.2', 'SPOTS', 'RTU-L.O.1.15', 'DI-9', 'RLY-5-13', '', 'SA', 32, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre3-clim', 'CLIM SPLIT', 'climate', '27.3', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-10', 'RLY-5-14', 'R', 'VV19(1)', 34, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre3-volet', 'VOLET', 'shutter', '27.4', 'VOLET', 'RTU-L.O.1.15', 'DI-11', 'RLY-5-15', 'R', 'VV20(1)', 35, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 28: GYM
  createConfiguredRoom('INTER-28', 'GYM', 'ETAGE', 25, [
    createConfiguredDevice('gym-spots', 'SPOTS GYM', 'light', '28.1', 'SPOTS GYM', 'RTU-L.O.1.8', 'DI-0', 'RLY-5-15', '', 'SA', 2, 'teal', 'OK', 'OK'),
    createConfiguredDevice('gym-clim', 'CLIM SPLIT', 'climate', '28.2', 'CLIM SPLIT', 'RTU-L.O.1.8', 'DI-1', 'RLY-5-16', 'R', 'VV16(1)', 36, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('gym-volet1', 'VOLET 1', 'shutter', '28.3', 'VOLET 1', 'RTU-L.O.1.8', 'DI-2', 'RLY-5-17', 'R', 'VV17(1)', 37, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('gym-volet2', 'VOLET 2', 'shutter', '28.4', 'VOLET 2', 'RTU-L.O.1.8', 'DI-3', 'RLY-5-18', 'R', 'VV18(1)', 38, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 29: PETIT COULOIR
  createConfiguredRoom('INTER-29', 'PETIT COULOIR', 'ETAGE', 8, [
    createConfiguredDevice('petit-couloir-spots', 'SPOTS PETIT COULOIR', 'light', '29.1', 'SPOTS PETIT COULOIR', 'RTU-L.O.1.15', 'DI-5', 'RLY-1-1', 'R', 'MA13(1)', 1, 'blue', 'OK', 'OK'),
    createConfiguredDevice('petit-couloir-clim', 'CLIM SPLIT', 'climate', '29.2', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-6', 'RLY-1-2', 'R', 'VV21(1)', 39, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('petit-couloir-volet1', 'VOLET 1', 'shutter', '29.3', 'VOLET 1', 'RTU-L.O.1.15', 'DI-7', 'RLY-1-3', 'R', 'VV22(1)', 40, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('petit-couloir-volet2', 'VOLET 2', 'shutter', '29.4', 'VOLET 2', 'RTU-L.O.1.15', 'DI-8', 'RLY-1-4', 'R', 'VV23(1)', 41, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 30: CHAMBRE PRINCIPALE
  createConfiguredRoom('INTER-30', 'CHAMBRE PRINCIPALE', 'ETAGE', 35, [
    createConfiguredDevice('chambre-principale-spots-dressing', 'SPOTS DRESSING', 'light', '30.1', 'SPOTS DRESSING', 'RTU-L.O.1.15', 'DI-12', 'RLY-5-17', '', 'SA', 4, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre-principale-lustre', 'LUSTRE', 'light', '30.2', 'LUSTRE', 'RTU-L.O.1.15', 'DI-13', 'RLY-5-18', '', 'SA', 5, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre-principale-spots', 'SPOTS', 'light', '30.3', 'SPOTS', 'RTU-L.O.1.15', 'DI-14', 'RLY-5-19', '', 'SA', 6, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre-principale-clim', 'CLIM SPLIT', 'climate', '30.4', 'CLIM SPLIT', 'RTU-L.O.1.15', 'DI-15', 'RLY-5-20', 'R', 'VV24(1)', 42, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre-principale-volet1', 'VOLET 1', 'shutter', '30.5', 'VOLET 1', 'RTU-L.O.1.15', 'DI-16', 'RLY-5-21', 'R', 'VV25(1)', 43, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('chambre-principale-volet2', 'VOLET 2', 'shutter', '30.6', 'VOLET 2', 'RTU-L.O.1.15', 'DI-17', 'RLY-5-22', 'R', 'VV26(1)', 44, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('chambre-principale-applique', 'APPLIQUE', 'light', '30.7', 'APPLIQUE', 'RTU-L.O.1.15', 'DI-18', 'RLY-5-23', 'R', 'VV27(1)', 45, 'green', 'OK', 'OK')
  ]),

  // INTER 31: CHAMBRE 4
  createConfiguredRoom('INTER-31', 'CHAMBRE 4', 'ETAGE', 18, [
    createConfiguredDevice('chambre4-lustre', 'LUSTRE', 'light', '31.1', 'LUSTRE', 'RTU-L.O.1.14', 'DI-13', 'RLY-5-22', '', 'SA', 9, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre4-spots', 'SPOTS', 'light', '31.2', 'SPOTS', 'RTU-L.O.1.14', 'DI-14', 'RLY-5-23', '', 'SA', 10, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre4-clim', 'CLIM SPLIT', 'climate', '31.3', 'CLIM SPLIT', 'RTU-L.O.1.14', 'DI-15', 'RLY-5-24', 'R', 'VV23(1)', 46, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre4-volet', 'VOLET', 'shutter', '31.4', 'VOLET', 'RTU-L.O.1.14', 'DI-16', 'RLY-5-25', 'R', 'VV24(1)', 47, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 32: SDB CHAMBRE PRINCIPAL
  createConfiguredRoom('INTER-32', 'SDB CHAMBRE PRINCIPAL', 'ETAGE', 15, [
    createConfiguredDevice('sdb-principale-lustre', 'LUSTRE', 'light', '32.1', 'LUSTRE', 'RTU-L.O.1.13', 'DI-15', 'RLY-5-25', '', 'SA', 12, 'teal', 'OK', 'OK'),
    createConfiguredDevice('sdb-principale-spots', 'SPOTS', 'light', '32.2', 'SPOTS', 'RTU-L.O.1.13', 'DI-16', 'RLY-5-26', '', 'SA', 13, 'teal', 'OK', 'OK'),
    createConfiguredDevice('sdb-principale-clim', 'CLIM SPLIT', 'climate', '32.3', 'CLIM SPLIT', 'RTU-L.O.1.13', 'DI-17', 'RLY-5-27', 'R', 'VV25(1)', 48, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('sdb-principale-volet', 'VOLET', 'shutter', '32.4', 'VOLET', 'RTU-L.O.1.13', 'DI-18', 'RLY-5-28', 'R', 'VV26(1)', 49, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 33: CHAMBRE 5
  createConfiguredRoom('INTER-33', 'CHAMBRE 5', 'ETAGE', 18, [
    createConfiguredDevice('chambre5-lustre', 'LUSTRE', 'light', '33.1', 'LUSTRE', 'RTU-L.O.1.14', 'DI-17', 'RLY-5-26', '', 'SA', 11, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre5-spots', 'SPOTS', 'light', '33.2', 'SPOTS', 'RTU-L.O.1.14', 'DI-18', 'RLY-5-27', '', 'SA', 12, 'teal', 'OK', 'OK'),
    createConfiguredDevice('chambre5-clim', 'CLIM SPLIT', 'climate', '33.3', 'CLIM SPLIT', 'RTU-L.O.1.14', 'DI-19', 'RLY-5-28', 'R', 'VV25(1)', 50, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('chambre5-volet', 'VOLET', 'shutter', '33.4', 'VOLET', 'RTU-L.O.1.14', 'DI-20', 'RLY-5-29', 'R', 'VV26(1)', 51, 'green', 'OK', 'OK', { position: 0 })
  ])
];

// Données du SOUS-SOL
export const sousSolRooms: Room[] = [
  // INTER 34: BAS ESCALIER
  createConfiguredRoom('INTER-34', 'BAS ESCALIER', 'SOUS_SOL', 10, [
    createConfiguredDevice('bas-escalier-spots', 'SPOTS HALL', 'light', '34.1', 'SPOTS HALL', 'RTU-L.O.1.8', 'DI-12', 'RLY-5-28', '', 'SA', 15, 'teal', 'OK', 'OK'),
    createConfiguredDevice('bas-escalier-clim', 'CLIM SPLIT', 'climate', '34.2', 'CLIM SPLIT', 'RTU-L.O.1.8', 'DI-13', 'RLY-5-29', 'R', 'VV13(1)', 52, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('bas-escalier-volet1', 'VOLET 1', 'shutter', '34.3', 'VOLET 1', 'RTU-L.O.1.8', 'DI-14', 'RLY-5-30', 'R', 'VV14(1)', 53, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('bas-escalier-volet2', 'VOLET 2', 'shutter', '34.4', 'VOLET 2', 'RTU-L.O.1.8', 'DI-15', 'RLY-5-31', 'R', 'VV15(1)', 54, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 35: SALLE DE CINE
  createConfiguredRoom('INTER-35', 'SALLE DE CINE', 'SOUS_SOL', 30, [
    createConfiguredDevice('cinema-spots', 'SPOTS CINEMA', 'light', '35.1', 'SPOTS CINEMA', 'RTU-L.O.1.9', 'DI-9', 'RLY-5-31', '', 'SA', 18, 'teal', 'OK', 'OK'),
    createConfiguredDevice('cinema-clim', 'CLIM SPLIT', 'climate', '35.2', 'CLIM SPLIT', 'RTU-L.O.1.9', 'DI-10', 'RLY-4-1', 'R', 'VV10(1)', 55, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('cinema-volet1', 'VOLET 1', 'shutter', '35.3', 'VOLET 1', 'RTU-L.O.1.9', 'DI-11', 'RLY-4-2', 'R', 'VV11(1)', 56, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('cinema-volet2', 'VOLET 2', 'shutter', '35.4', 'VOLET 2', 'RTU-L.O.1.9', 'DI-12', 'RLY-4-3', 'R', 'VV12(1)', 57, 'green', 'OK', 'OK', { position: 0 })
  ]),

  // INTER 36: CAVE A VIN
  createConfiguredRoom('INTER-36', 'CAVE A VIN', 'SOUS_SOL', 15, [
    createConfiguredDevice('cave-spots', 'SPOTS CAVE A VIN', 'light', '36.1', 'SPOTS CAVE A VIN', 'RTU-L.O.1.9', 'DI-1', 'RLY-4-1', '', 'SA', 21, 'teal', 'OK', 'OK'),
    createConfiguredDevice('cave-clim', 'CLIM SPLIT', 'climate', '36.2', 'CLIM SPLIT', 'RTU-L.O.1.9', 'DI-2', 'RLY-4-2', 'R', 'VV13(1)', 58, 'teal', 'OK', 'OK', { temperature: 22 }),
    createConfiguredDevice('cave-volet1', 'VOLET 1', 'shutter', '36.3', 'VOLET 1', 'RTU-L.O.1.9', 'DI-3', 'RLY-4-3', 'R', 'VV14(1)', 59, 'green', 'OK', 'OK', { position: 0 }),
    createConfiguredDevice('cave-volet2', 'VOLET 2', 'shutter', '36.4', 'VOLET 2', 'RTU-L.O.1.9', 'DI-4', 'RLY-4-4', 'R', 'VV15(1)', 60, 'green', 'OK', 'OK', { position: 0 })
  ])
];
