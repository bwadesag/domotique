// Données complètes du bâtiment NYOM avec toutes les pièces (INTER 1 à 36)
import { Building, Room, LightDevice } from '../types/realDomotique';

// Fonction pour créer un appareil avec les données Modbus
const createDevice = (
  id: string,
  name: string,
  type: 'light' | 'climate' | 'shutter' | 'appliance',
  rtuAddress: string,
  coilAddress: string,
  relayNumber: string,
  ictType: string,
  statSA?: string,
  additionalProps: any = {}
): LightDevice => ({
  id,
  name,
  type,
  modbus: {
    rtuAddress,
    coilAddress,
    relayNumber,
    ictType,
    raccordement: '',
    statSA,
    status: 'OK'
  },
  isOn: false,
  ...additionalProps
});

// Fonction pour créer une pièce
const createRoom = (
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

export const nyomCompleteData: Building = {
  id: 'NYOM',
  name: 'TA MAISON CONNECTÉE',
  levels: {
    RDC: [
      // INTER 1: SALON
      createRoom('INTER-1', 'SALON', 'RDC', 35, [
        createDevice('salon-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.11', 'DE-5', 'RLY-2-3', 'VV5(1)'),
        createDevice('salon-clim1', 'CLIM SPLIT1', 'climate', 'RTU-1.O.1.11', 'DE-6', 'RLY-2-4', 'VV6(1)', '', { temperature: 22 }),
        createDevice('salon-spots', 'SPOTS', 'light', 'RTU-1.O.1.11', 'DE-3', 'RLY-2-2', 'SA', '1'),
        createDevice('salon-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.11', 'DE-7', 'RLY-2-5', 'VV7(1)', '', { position: 0 }),
        createDevice('salon-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.11', 'DE-8', 'RLY-2-6', 'VV8(1)', '', { position: 0 }),
        createDevice('salon-applique1', 'APPLIQUE 1', 'light', 'RTU-1.O.1.11', 'DE-9', 'RLY-2-7', 'VV9(1)'),
        createDevice('salon-applique2', 'APPLIQUE 2', 'light', 'RTU-1.O.1.11', 'DE-10', 'RLY-2-8', 'VV10(1)')
      ]),

      // INTER 2: HALL D'ENTREE D
      createRoom('INTER-2', 'HALL D\'ENTREE D', 'RDC', 15, [
        createDevice('hall-d-lustres', 'HALL LUSTRES', 'light', 'RTU-1.O.1.12', 'DE-9', 'RLY-2-5', 'VV1(1)'),
        createDevice('hall-d-spots', 'SPOTS', 'light', 'RTU-1.O.1.12', 'DE-10', 'RLY-2-6', 'SA', '2'),
        createDevice('hall-d-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.12', 'DE-11', 'RLY-2-7', 'VV2(1)', '', { temperature: 22 }),
        createDevice('hall-d-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.12', 'DE-12', 'RLY-2-8', 'VV3(1)', '', { position: 0 }),
        createDevice('hall-d-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.12', 'DE-13', 'RLY-2-9', 'VV4(1)', '', { position: 0 }),
        createDevice('hall-d-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.12', 'DE-14', 'RLY-2-10', 'VV5(1)'),
        createDevice('hall-d-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.12', 'DE-15', 'RLY-2-11', 'VV6(1)')
      ]),

      // INTER 3: HALL D'ENTREE G
      createRoom('INTER-3', 'HALL D\'ENTREE G', 'RDC', 15, [
        createDevice('hall-g-lustres', 'HALL LUSTRES', 'light', 'RTU-1.O.1.12', 'DE-2', 'RLY-2-5', 'VV1(2)'),
        createDevice('hall-g-spots', 'SPOTS', 'light', 'RTU-1.O.1.12', 'DE-3', 'RLY-2-6', 'SA', '3'),
        createDevice('hall-g-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.12', 'DE-4', 'RLY-2-7', 'VV2(2)', '', { temperature: 22 }),
        createDevice('hall-g-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.12', 'DE-5', 'RLY-2-8', 'VV3(2)', '', { position: 0 }),
        createDevice('hall-g-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.12', 'DE-6', 'RLY-2-9', 'VV4(2)', '', { position: 0 }),
        createDevice('hall-g-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.12', 'DE-7', 'RLY-2-10', 'VV5(2)'),
        createDevice('hall-g-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.12', 'DE-8', 'RLY-2-11', 'VV6(2)')
      ]),

      // INTER 4: SALON 2
      createRoom('INTER-4', 'SALON 2', 'RDC', 30, [
        createDevice('salon2-lustre1', 'LUSTRE 1', 'light', 'RTU-1.O.1.11', 'DE-11', 'RLY-2-1', 'VV8(2)'),
        createDevice('salon2-lustre2', 'LUSTRE 2', 'light', 'RTU-1.O.1.11', 'DE-12', 'RLY-2-2', 'VV9(2)'),
        createDevice('salon2-spots', 'SPOTS', 'light', 'RTU-1.O.1.11', 'DE-13', 'RLY-2-3', 'SA', '4'),
        createDevice('salon2-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.11', 'DE-14', 'RLY-2-4', 'VV10(2)', '', { temperature: 22 }),
        createDevice('salon2-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.11', 'DE-15', 'RLY-2-5', 'VV11(2)', '', { position: 0 }),
        createDevice('salon2-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.11', 'DE-16', 'RLY-2-6', 'VV12(2)', '', { position: 0 }),
        createDevice('salon2-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.11', 'DE-17', 'RLY-2-7', 'VV13(2)')
      ]),

      // INTER 5: ESCALIER BAS
      createRoom('INTER-5', 'ESCALIER BAS', 'RDC', 12, [
        createDevice('escalier-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.12', 'DE-7', 'RLY-3-5', 'SA', '5'),
        createDevice('escalier-spots', 'SPOTS', 'light', 'RTU-1.O.1.12', 'DE-8', 'RLY-3-6', 'SA', '6'),
        createDevice('escalier-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.12', 'DE-9', 'RLY-3-7', 'VV7(1)', '', { temperature: 22 }),
        createDevice('escalier-volet', 'VOLET', 'shutter', 'RTU-1.O.1.12', 'DE-10', 'RLY-3-8', 'VV8(1)', '', { position: 0 })
      ]),

      // INTER 6: SALLE A MANGER
      createRoom('INTER-6', 'SALLE A MANGER', 'RDC', 28, [
        createDevice('salle-manger-lustres', 'LUSTRES', 'light', 'RTU-1.O.1.4', 'DE-13', 'RLY-3-7', 'SA', '7'),
        createDevice('salle-manger-spots', 'SPOTS', 'light', 'RTU-1.O.1.4', 'DE-14', 'RLY-3-8', 'SA', '8'),
        createDevice('salle-manger-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.4', 'DE-15', 'RLY-3-9', 'VV7(1)', '', { temperature: 22 }),
        createDevice('salle-manger-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.4', 'DE-16', 'RLY-3-10', 'VV8(1)', '', { position: 0 }),
        createDevice('salle-manger-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.4', 'DE-17', 'RLY-3-11', 'VV9(1)', '', { position: 0 }),
        createDevice('salle-manger-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.4', 'DE-18', 'RLY-3-12', 'VV10(1)'),
        createDevice('salle-manger-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.4', 'DE-19', 'RLY-3-13', 'VV11(1)')
      ]),

      // INTER 7: CUISINE
      createRoom('INTER-7', 'CUISINE', 'RDC', 25, [
        createDevice('cuisine-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.4', 'DE-0', 'RLY-3-11', 'SA', '11'),
        createDevice('cuisine-spots', 'SPOTS', 'light', 'RTU-1.O.1.4', 'DE-1', 'RLY-3-12', 'SA', '12'),
        createDevice('cuisine-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.4', 'DE-2', 'RLY-3-13', 'VV2(1)', '', { temperature: 22 }),
        createDevice('cuisine-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.4', 'DE-3', 'RLY-3-14', 'VV3(1)', '', { position: 0 }),
        createDevice('cuisine-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.4', 'DE-4', 'RLY-3-15', 'VV4(1)', '', { position: 0 }),
        createDevice('cuisine-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.4', 'DE-5', 'RLY-3-16', 'VV5(1)'),
        createDevice('cuisine-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.4', 'DE-6', 'RLY-3-17', 'VV6(1)')
      ]),

      // INTER 8: CHAMBRE VISITEUR
      createRoom('INTER-8', 'CHAMBRE VISITEUR', 'RDC', 20, [
        createDevice('visiteur-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.6', 'DE-0', 'RLY-3-16', 'SA', '16'),
        createDevice('visiteur-spots', 'SPOTS', 'light', 'RTU-1.O.1.6', 'DE-1', 'RLY-3-17', 'SA', '17'),
        createDevice('visiteur-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.6', 'DE-2', 'RLY-3-18', 'VV12(1)', '', { temperature: 22 }),
        createDevice('visiteur-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.6', 'DE-3', 'RLY-3-19', 'VV13(1)', '', { position: 0 }),
        createDevice('visiteur-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.6', 'DE-4', 'RLY-3-20', 'VV14(1)', '', { position: 0 }),
        createDevice('visiteur-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.6', 'DE-5', 'RLY-3-21', 'VV15(1)')
      ]),

      // INTER 9: BUREAU
      createRoom('INTER-9', 'BUREAU', 'RDC', 18, [
        createDevice('bureau-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.5', 'DE-0', 'RLY-3-20', 'SA', '20'),
        createDevice('bureau-spots', 'SPOTS', 'light', 'RTU-1.O.1.5', 'DE-1', 'RLY-3-21', 'SA', '21'),
        createDevice('bureau-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.5', 'DE-2', 'RLY-3-22', 'VV16(1)', '', { temperature: 22 }),
        createDevice('bureau-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.5', 'DE-3', 'RLY-3-23', 'VV17(1)', '', { position: 0 }),
        createDevice('bureau-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.5', 'DE-4', 'RLY-3-24', 'VV18(1)', '', { position: 0 }),
        createDevice('bureau-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.5', 'DE-5', 'RLY-3-25', 'VV19(1)'),
        createDevice('bureau-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.5', 'DE-6', 'RLY-3-26', 'VV20(1)')
      ]),

      // INTER 10: WC COULOIR
      createRoom('INTER-10', 'WC COULOIR', 'RDC', 8, [
        createDevice('wc-spots', 'SPOTS WC', 'light', 'RTU-1.O.1.5', 'DE-12', 'RLY-3-24', 'SA', '24'),
        createDevice('wc-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.5', 'DE-13', 'RLY-3-25', 'VV21(1)', '', { temperature: 22 }),
        createDevice('wc-volet', 'VOLET', 'shutter', 'RTU-1.O.1.5', 'DE-14', 'RLY-3-26', 'VV22(1)', '', { position: 0 }),
        createDevice('wc-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.5', 'DE-15', 'RLY-3-27', 'VV23(1)')
      ]),

      // INTER 11: PISCINE
      createRoom('INTER-11', 'PISCINE', 'RDC', 40, [
        createDevice('piscine-spots', 'SPOTS PISCINE', 'light', 'RTU-1.O.1.6', 'DE-6', 'RLY-3-22', 'SA', '22'),
        createDevice('piscine-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.6', 'DE-7', 'RLY-3-23', 'VV16(1)', '', { temperature: 22 }),
        createDevice('piscine-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.6', 'DE-8', 'RLY-3-24', 'VV17(1)', '', { position: 0 }),
        createDevice('piscine-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.6', 'DE-9', 'RLY-3-25', 'VV18(1)', '', { position: 0 }),
        createDevice('piscine-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.6', 'DE-10', 'RLY-3-26', 'VV19(1)')
      ]),

      // INTER 12: CHAMBRE PRINCIPALE
      createRoom('INTER-12', 'CHAMBRE PRINCIPALE', 'RDC', 35, [
        createDevice('chambre-principale-rdc-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.6', 'DE-11', 'RLY-3-27', 'SA', '27'),
        createDevice('chambre-principale-rdc-spots', 'SPOTS', 'light', 'RTU-1.O.1.6', 'DE-12', 'RLY-3-28', 'SA', '28'),
        createDevice('chambre-principale-rdc-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.6', 'DE-13', 'RLY-3-29', 'VV20(1)', '', { temperature: 22 }),
        createDevice('chambre-principale-rdc-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.6', 'DE-14', 'RLY-3-30', 'VV21(1)', '', { position: 0 }),
        createDevice('chambre-principale-rdc-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.6', 'DE-15', 'RLY-3-31', 'VV22(1)', '', { position: 0 }),
        createDevice('chambre-principale-rdc-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.6', 'DE-16', 'RLY-3-32', 'VV23(1)')
      ]),

      // INTER 13: SPA
      createRoom('INTER-13', 'SPA', 'RDC', 25, [
        createDevice('spa-spots', 'SPOTS SPA', 'light', 'RTU-1.O.1.6', 'DE-17', 'RLY-3-33', 'SA', '33'),
        createDevice('spa-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.6', 'DE-18', 'RLY-3-34', 'VV24(1)', '', { temperature: 22 }),
        createDevice('spa-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.6', 'DE-19', 'RLY-3-35', 'VV25(1)', '', { position: 0 }),
        createDevice('spa-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.6', 'DE-20', 'RLY-3-36', 'VV26(1)', '', { position: 0 }),
        createDevice('spa-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.6', 'DE-21', 'RLY-3-37', 'VV27(1)')
      ]),

      // INTER 14: PISCINE 2
      createRoom('INTER-14', 'PISCINE 2', 'RDC', 30, [
        createDevice('piscine2-spots', 'SPOTS PISCINE 2', 'light', 'RTU-1.O.1.7', 'DE-0', 'RLY-3-38', 'SA', '38'),
        createDevice('piscine2-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.7', 'DE-1', 'RLY-3-39', 'VV28(1)', '', { temperature: 22 }),
        createDevice('piscine2-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.7', 'DE-2', 'RLY-3-40', 'VV29(1)', '', { position: 0 }),
        createDevice('piscine2-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.7', 'DE-3', 'RLY-3-41', 'VV30(1)', '', { position: 0 })
      ]),

      // INTER 15: CHAMBRE PRINCIPALE/ENTREE GARAGE
      createRoom('INTER-15', 'CHAMBRE PRINCIPALE/ENTREE GARAGE', 'RDC', 20, [
        createDevice('chambre-garage-spots', 'SPOTS', 'light', 'RTU-1.O.1.7', 'DE-4', 'RLY-3-42', 'SA', '42'),
        createDevice('chambre-garage-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.7', 'DE-5', 'RLY-3-43', 'VV31(1)', '', { temperature: 22 }),
        createDevice('chambre-garage-volet', 'VOLET', 'shutter', 'RTU-1.O.1.7', 'DE-6', 'RLY-3-44', 'VV32(1)', '', { position: 0 }),
        createDevice('chambre-garage-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.7', 'DE-7', 'RLY-3-45', 'VV33(1)')
      ]),

      // INTER 16: SDB
      createRoom('INTER-16', 'SDB', 'RDC', 15, [
        createDevice('sdb-rdc-spots', 'SPOTS SDB', 'light', 'RTU-1.O.1.7', 'DE-8', 'RLY-3-46', 'SA', '46'),
        createDevice('sdb-rdc-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.7', 'DE-9', 'RLY-3-47', 'VV34(1)', '', { temperature: 22 }),
        createDevice('sdb-rdc-volet', 'VOLET', 'shutter', 'RTU-1.O.1.7', 'DE-10', 'RLY-3-48', 'VV35(1)', '', { position: 0 }),
        createDevice('sdb-rdc-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.7', 'DE-11', 'RLY-3-49', 'VV36(1)')
      ]),

      // INTER 17: WC
      createRoom('INTER-17', 'WC', 'RDC', 8, [
        createDevice('wc-rdc-spots', 'SPOTS WC', 'light', 'RTU-1.O.1.7', 'DE-12', 'RLY-3-50', 'SA', '50'),
        createDevice('wc-rdc-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.7', 'DE-13', 'RLY-3-51', 'VV37(1)', '', { temperature: 22 }),
        createDevice('wc-rdc-volet', 'VOLET', 'shutter', 'RTU-1.O.1.7', 'DE-14', 'RLY-3-52', 'VV38(1)', '', { position: 0 }),
        createDevice('wc-rdc-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.7', 'DE-15', 'RLY-3-53', 'VV39(1)')
      ])
    ],
    ETAGE: [
      // INTER 18: SALLE D'ETUDE
      createRoom('INTER-18', 'SALLE D\'ETUDE', 'ETAGE', 22, [
        createDevice('etude-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.14', 'DE-7', 'RLY-2-19', 'SA', '6'),
        createDevice('etude-spots', 'SPOTS', 'light', 'RTU-1.O.1.14', 'DE-8', 'RLY-2-20', 'SA', '7'),
        createDevice('etude-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.14', 'DE-9', 'RLY-2-21', 'VV7(1)', '', { temperature: 22 }),
        createDevice('etude-volet', 'VOLET', 'shutter', 'RTU-1.O.1.14', 'DE-10', 'RLY-2-22', 'VV8(1)', '', { position: 0 })
      ]),

      // INTER 19: SALLE DE PRIERE
      createRoom('INTER-19', 'SALLE DE PRIERE', 'ETAGE', 18, [
        createDevice('priere-spots', 'SPOTS', 'light', 'RTU-1.O.1.14', 'DE-6', 'RLY-2-21', 'SA', '8'),
        createDevice('priere-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.14', 'DE-7', 'RLY-2-22', 'VV7(2)', '', { temperature: 22 }),
        createDevice('priere-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.14', 'DE-8', 'RLY-2-23', 'VV8(2)', '', { position: 0 }),
        createDevice('priere-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.14', 'DE-9', 'RLY-2-24', 'VV9(2)', '', { position: 0 })
      ]),

      // INTER 20: BALCON TERRASSE
      createRoom('INTER-20', 'BALCON TERRASSE', 'ETAGE', 25, [
        createDevice('balcon-hublots', 'HUBLOTS BALCON', 'light', 'RTU-1.O.1.9', 'DE-10', 'RLY-2-24', 'SA', '11'),
        createDevice('balcon-spots', 'SPOTS', 'light', 'RTU-1.O.1.9', 'DE-11', 'RLY-2-25', 'SA', '12'),
        createDevice('balcon-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.9', 'DE-12', 'RLY-2-26', 'VV16(1)', '', { temperature: 22 }),
        createDevice('balcon-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.9', 'DE-13', 'RLY-2-27', 'VV17(1)', '', { position: 0 }),
        createDevice('balcon-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.9', 'DE-14', 'RLY-2-28', 'VV18(1)', '', { position: 0 }),
        createDevice('balcon-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.9', 'DE-15', 'RLY-2-29', 'VV19(1)'),
        createDevice('balcon-bande-led', 'BANDE LED', 'light', 'RTU-1.O.1.9', 'DE-16', 'RLY-2-30', 'VV20(1)')
      ]),

      // INTER 21: ESCALIER
      createRoom('INTER-21', 'ESCALIER', 'ETAGE', 12, [
        createDevice('escalier-etage-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.13', 'DE-3', 'RLY-2-29', 'SA', '16'),
        createDevice('escalier-etage-spots', 'SPOTS', 'light', 'RTU-1.O.1.13', 'DE-4', 'RLY-2-30', 'SA', '17'),
        createDevice('escalier-etage-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.13', 'DE-5', 'RLY-2-31', 'VV21(1)', '', { temperature: 22 }),
        createDevice('escalier-etage-volet', 'VOLET', 'shutter', 'RTU-1.O.1.13', 'DE-6', 'RLY-2-32', 'VV22(1)', '', { position: 0 })
      ]),

      // INTER 22: CHAMBRE 1
      createRoom('INTER-22', 'CHAMBRE 1', 'ETAGE', 20, [
        createDevice('chambre1-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.15', 'DE-6', 'RLY-2-31', 'SA', '18'),
        createDevice('chambre1-spots', 'SPOTS', 'light', 'RTU-1.O.1.15', 'DE-7', 'RLY-5-1', 'SA', '19'),
        createDevice('chambre1-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-8', 'RLY-5-2', 'VV8(1)', '', { temperature: 22 }),
        createDevice('chambre1-volet', 'VOLET', 'shutter', 'RTU-1.O.1.15', 'DE-9', 'RLY-5-3', 'VV9(1)', '', { position: 0 })
      ]),

      // INTER 23: CHAMBRE 2
      createRoom('INTER-23', 'CHAMBRE 2', 'ETAGE', 18, [
        createDevice('chambre2-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.15', 'DE-2', 'RLY-5-2', 'SA', '21'),
        createDevice('chambre2-spots', 'SPOTS', 'light', 'RTU-1.O.1.15', 'DE-3', 'RLY-5-3', 'SA', '22'),
        createDevice('chambre2-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-4', 'RLY-5-4', 'VV10(1)', '', { temperature: 22 }),
        createDevice('chambre2-volet', 'VOLET', 'shutter', 'RTU-1.O.1.15', 'DE-5', 'RLY-5-5', 'VV11(1)', '', { position: 0 })
      ]),

      // INTER 24: SEJOUR
      createRoom('INTER-24', 'SEJOUR', 'ETAGE', 32, [
        createDevice('sejour-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.9', 'DE-6', 'RLY-5-5', 'SA', '24'),
        createDevice('sejour-spots', 'SPOTS', 'light', 'RTU-1.O.1.9', 'DE-7', 'RLY-5-6', 'SA', '25'),
        createDevice('sejour-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.9', 'DE-8', 'RLY-5-7', 'VV12(1)', '', { temperature: 22 }),
        createDevice('sejour-volet', 'VOLET', 'shutter', 'RTU-1.O.1.9', 'DE-9', 'RLY-5-8', 'VV13(1)', '', { position: 0 })
      ]),

      // INTER 25: SALLE DE JEUX
      createRoom('INTER-25', 'SALLE DE JEUX', 'ETAGE', 28, [
        createDevice('jeux-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.9', 'DE-15', 'RLY-5-8', 'SA', '27'),
        createDevice('jeux-spots', 'SPOTS', 'light', 'RTU-1.O.1.9', 'DE-16', 'RLY-5-9', 'SA', '28'),
        createDevice('jeux-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.9', 'DE-17', 'RLY-5-10', 'VV14(1)', '', { temperature: 22 }),
        createDevice('jeux-volet', 'VOLET', 'shutter', 'RTU-1.O.1.9', 'DE-18', 'RLY-5-11', 'VV15(1)', '', { position: 0 })
      ]),

      // INTER 26: WC COULOIR
      createRoom('INTER-26', 'WC COULOIR', 'ETAGE', 8, [
        createDevice('wc-etage-spots', 'SPOTS WC', 'light', 'RTU-1.O.1.15', 'DE-13', 'RLY-5-10', 'SA', '29'),
        createDevice('wc-etage-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-14', 'RLY-5-11', 'VV16(1)', '', { temperature: 22 }),
        createDevice('wc-etage-volet', 'VOLET', 'shutter', 'RTU-1.O.1.15', 'DE-15', 'RLY-5-12', 'VV17(1)', '', { position: 0 }),
        createDevice('wc-etage-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.15', 'DE-16', 'RLY-5-13', 'VV18(1)')
      ]),

      // INTER 27: CHAMBRE 3
      createRoom('INTER-27', 'CHAMBRE 3', 'ETAGE', 18, [
        createDevice('chambre3-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.15', 'DE-8', 'RLY-5-12', 'SA', '31'),
        createDevice('chambre3-spots', 'SPOTS', 'light', 'RTU-1.O.1.15', 'DE-9', 'RLY-5-13', 'SA', '32'),
        createDevice('chambre3-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-10', 'RLY-5-14', 'VV19(1)', '', { temperature: 22 }),
        createDevice('chambre3-volet', 'VOLET', 'shutter', 'RTU-1.O.1.15', 'DE-11', 'RLY-5-15', 'VV20(1)', '', { position: 0 })
      ]),

      // INTER 28: GYM
      createRoom('INTER-28', 'GYM', 'ETAGE', 25, [
        createDevice('gym-spots', 'SPOTS GYM', 'light', 'RTU-1.O.1.8', 'DE-0', 'RLY-5-15', 'SA', '2'),
        createDevice('gym-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.8', 'DE-1', 'RLY-5-16', 'VV16(1)', '', { temperature: 22 }),
        createDevice('gym-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.8', 'DE-2', 'RLY-5-17', 'VV17(1)', '', { position: 0 }),
        createDevice('gym-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.8', 'DE-3', 'RLY-5-18', 'VV18(1)', '', { position: 0 })
      ]),

      // INTER 29: PETIT COULOIR
      createRoom('INTER-29', 'PETIT COULOIR', 'ETAGE', 8, [
        createDevice('petit-couloir-spots', 'SPOTS PETIT COULOIR', 'light', 'RTU-1.O.1.15', 'DE-5', 'RLY-1-1', 'MA13(1)', ''),
        createDevice('petit-couloir-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-6', 'RLY-1-2', 'VV21(1)', '', { temperature: 22 }),
        createDevice('petit-couloir-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.15', 'DE-7', 'RLY-1-3', 'VV22(1)', '', { position: 0 }),
        createDevice('petit-couloir-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.15', 'DE-8', 'RLY-1-4', 'VV23(1)', '', { position: 0 })
      ]),

      // INTER 30: CHAMBRE PRINCIPALE
      createRoom('INTER-30', 'CHAMBRE PRINCIPALE', 'ETAGE', 35, [
        createDevice('chambre-principale-spots-dressing', 'SPOTS DRESSING', 'light', 'RTU-1.O.1.15', 'DE-12', 'RLY-5-17', 'SA', '4'),
        createDevice('chambre-principale-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.15', 'DE-13', 'RLY-5-18', 'SA', '5'),
        createDevice('chambre-principale-spots', 'SPOTS', 'light', 'RTU-1.O.1.15', 'DE-14', 'RLY-5-19', 'SA', '6'),
        createDevice('chambre-principale-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.15', 'DE-15', 'RLY-5-20', 'VV24(1)', '', { temperature: 22 }),
        createDevice('chambre-principale-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.15', 'DE-16', 'RLY-5-21', 'VV25(1)', '', { position: 0 }),
        createDevice('chambre-principale-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.15', 'DE-17', 'RLY-5-22', 'VV26(1)', '', { position: 0 }),
        createDevice('chambre-principale-applique', 'APPLIQUE', 'light', 'RTU-1.O.1.15', 'DE-18', 'RLY-5-23', 'VV27(1)')
      ]),

      // INTER 31: CHAMBRE 4
      createRoom('INTER-31', 'CHAMBRE 4', 'ETAGE', 18, [
        createDevice('chambre4-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.14', 'DE-13', 'RLY-5-22', 'SA', '9'),
        createDevice('chambre4-spots', 'SPOTS', 'light', 'RTU-1.O.1.14', 'DE-14', 'RLY-5-23', 'SA', '10'),
        createDevice('chambre4-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.14', 'DE-15', 'RLY-5-24', 'VV23(1)', '', { temperature: 22 }),
        createDevice('chambre4-volet', 'VOLET', 'shutter', 'RTU-1.O.1.14', 'DE-16', 'RLY-5-25', 'VV24(1)', '', { position: 0 })
      ]),

      // INTER 32: SDB CHAMBRE PRINCIPAL
      createRoom('INTER-32', 'SDB CHAMBRE PRINCIPAL', 'ETAGE', 15, [
        createDevice('sdb-principale-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.13', 'DE-15', 'RLY-5-25', 'SA', '12'),
        createDevice('sdb-principale-spots', 'SPOTS', 'light', 'RTU-1.O.1.13', 'DE-16', 'RLY-5-26', 'SA', '13'),
        createDevice('sdb-principale-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.13', 'DE-17', 'RLY-5-27', 'VV25(1)', '', { temperature: 22 }),
        createDevice('sdb-principale-volet', 'VOLET', 'shutter', 'RTU-1.O.1.13', 'DE-18', 'RLY-5-28', 'VV26(1)', '', { position: 0 })
      ]),

      // INTER 33: CHAMBRE 5
      createRoom('INTER-33', 'CHAMBRE 5', 'ETAGE', 18, [
        createDevice('chambre5-lustre', 'LUSTRE', 'light', 'RTU-1.O.1.14', 'DE-17', 'RLY-5-26', 'SA', '11'),
        createDevice('chambre5-spots', 'SPOTS', 'light', 'RTU-1.O.1.14', 'DE-18', 'RLY-5-27', 'SA', '12'),
        createDevice('chambre5-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.14', 'DE-19', 'RLY-5-28', 'VV25(1)', '', { temperature: 22 }),
        createDevice('chambre5-volet', 'VOLET', 'shutter', 'RTU-1.O.1.14', 'DE-20', 'RLY-5-29', 'VV26(1)', '', { position: 0 })
      ])
    ],
    SOUS_SOL: [
      // INTER 34: BAS ESCALIER
      createRoom('INTER-34', 'BAS ESCALIER', 'SOUS_SOL', 10, [
        createDevice('bas-escalier-spots', 'SPOTS HALL', 'light', 'RTU-1.O.1.8', 'DE-12', 'RLY-5-28', 'SA', '15'),
        createDevice('bas-escalier-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.8', 'DE-13', 'RLY-5-29', 'VV13(1)', '', { temperature: 22 }),
        createDevice('bas-escalier-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.8', 'DE-14', 'RLY-5-30', 'VV14(1)', '', { position: 0 }),
        createDevice('bas-escalier-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.8', 'DE-15', 'RLY-5-31', 'VV15(1)', '', { position: 0 })
      ]),

      // INTER 35: SALLE DE CINE
      createRoom('INTER-35', 'SALLE DE CINE', 'SOUS_SOL', 30, [
        createDevice('cinema-spots', 'SPOTS CINEMA', 'light', 'RTU-1.O.1.9', 'DE-9', 'RLY-5-31', 'SA', '18'),
        createDevice('cinema-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.9', 'DE-10', 'RLY-4-1', 'VV10(1)', '', { temperature: 22 }),
        createDevice('cinema-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.9', 'DE-11', 'RLY-4-2', 'VV11(1)', '', { position: 0 }),
        createDevice('cinema-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.9', 'DE-12', 'RLY-4-3', 'VV12(1)', '', { position: 0 })
      ]),

      // INTER 36: CAVE A VIN
      createRoom('INTER-36', 'CAVE A VIN', 'SOUS_SOL', 15, [
        createDevice('cave-spots', 'SPOTS CAVE A VIN', 'light', 'RTU-1.O.1.9', 'DE-1', 'RLY-4-1', 'SA', '21'),
        createDevice('cave-clim', 'CLIM SPLIT', 'climate', 'RTU-1.O.1.9', 'DE-2', 'RLY-4-2', 'VV13(1)', '', { temperature: 22 }),
        createDevice('cave-volet1', 'VOLET 1', 'shutter', 'RTU-1.O.1.9', 'DE-3', 'RLY-4-3', 'VV14(1)', '', { position: 0 }),
        createDevice('cave-volet2', 'VOLET 2', 'shutter', 'RTU-1.O.1.9', 'DE-4', 'RLY-4-4', 'VV15(1)', '', { position: 0 })
      ])
    ]
  },
  totalRooms: 36, // Total de toutes les pièces du bâtiment
  totalDevices: 245 // Total des appareils dans toutes les pièces
};

// Fonction pour calculer les statistiques en temps réel
export const calculateCompleteBuildingStats = (building: Building) => {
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
