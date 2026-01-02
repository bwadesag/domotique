// Données de configuration complètes du bâtiment NYOM basées sur le tableau de configuration
import { Building, Room, LightDevice } from '../types/realDomotique';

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

export const nyomConfigurationData: Building = {
  id: 'NYOM',
  name: 'TA MAISON CONNECTÉE',
  levels: {
    RDC: [
      // INTER 1: SALON
      createConfiguredRoom('INTER-1', 'SALON', 'RDC', 35, [
        createConfiguredDevice('salon-lustre', 'LUSTRE', 'light', '1.1', 'LUSTRE', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-3', 'R', 'VV5(1)', 1, 'blue', 'OK', 'OK'),
        createConfiguredDevice('salon-clim1', 'CLIM SPLIT1', 'climate', '1.2', 'CLIM SPLIT1', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-4', 'R', 'VV6(1)', 2, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('salon-spots', 'SPOTS', 'light', '1.3', 'SPOTS', 'RTU-L.O.1.11', 'DI-4', 'RLY-2-2', '', 'SA', 1, 'green', 'OK', 'OK'),
        createConfiguredDevice('salon-volet1', 'VOLET 1', 'shutter', '1.4', 'VOLET 1', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-5', 'R', 'VV7(1)', 3, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salon-volet2', 'VOLET 2', 'shutter', '1.5', 'VOLET 2', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-6', 'R', 'VV8(1)', 4, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salon-applique1', 'APPLIQUE 1', 'light', '1.6', 'APPLIQUE 1', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-7', 'R', 'VV9(1)', 5, 'green', 'OK', 'OK'),
        createConfiguredDevice('salon-applique2', 'APPLIQUE 2', 'light', '1.7', 'APPLIQUE 2', 'RTU-L.O.1.11', 'DI-6', 'RLY-2-8', 'R', 'VV10(1)', 6, 'green', 'OK', 'OK')
      ]),

      // INTER 2: HALL D'ENTREE D
      createConfiguredRoom('INTER-2', 'HALL D\'ENTREE D', 'RDC', 15, [
        createConfiguredDevice('hall-d-lustres', 'HALL LUSTRES', 'light', '2.1', 'HALL LUSTRES', 'RTU-L.O.1.12', 'DI-9', 'RLY-2-5', 'R', 'VV1(1)', 1, 'blue', 'OK', 'OK'),
        createConfiguredDevice('hall-d-spots', 'SPOTS', 'light', '2.2', 'SPOTS', 'RTU-L.O.1.12', 'DI-10', 'RLY-2-6', '', 'SA', 2, 'teal', 'OK', 'OK'),
        createConfiguredDevice('hall-d-clim', 'CLIM SPLIT', 'climate', '2.3', 'CLIM SPLIT', 'RTU-L.O.1.12', 'DI-11', 'RLY-2-7', 'R', 'VV2(1)', 3, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('hall-d-volet1', 'VOLET 1', 'shutter', '2.4', 'VOLET 1', 'RTU-L.O.1.12', 'DI-12', 'RLY-2-8', 'R', 'VV3(1)', 4, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('hall-d-volet2', 'VOLET 2', 'shutter', '2.5', 'VOLET 2', 'RTU-L.O.1.12', 'DI-13', 'RLY-2-9', 'R', 'VV4(1)', 5, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('hall-d-applique', 'APPLIQUE', 'light', '2.6', 'APPLIQUE', 'RTU-L.O.1.12', 'DI-14', 'RLY-2-10', 'R', 'VV5(1)', 6, 'green', 'OK', 'OK'),
        createConfiguredDevice('hall-d-bande-led', 'BANDE LED', 'light', '2.7', 'BANDE LED', 'RTU-L.O.1.12', 'DI-15', 'RLY-2-11', 'R', 'VV6(1)', 7, 'green', 'OK', 'OK')
      ]),

      // INTER 3: HALL D'ENTREE G
      createConfiguredRoom('INTER-3', 'HALL D\'ENTREE G', 'RDC', 15, [
        createConfiguredDevice('hall-g-lustres', 'HALL LUSTRES', 'light', '3.1', 'HALL LUSTRES', 'RTU-L.O.1.12', 'DI-2', 'RLY-2-5', 'R', 'VV1(2)', 1, 'blue', 'OK', 'OK'),
        createConfiguredDevice('hall-g-spots', 'SPOTS', 'light', '3.2', 'SPOTS', 'RTU-L.O.1.12', 'DI-3', 'RLY-2-6', '', 'SA', 3, 'teal', 'OK', 'OK'),
        createConfiguredDevice('hall-g-clim', 'CLIM SPLIT', 'climate', '3.3', 'CLIM SPLIT', 'RTU-L.O.1.12', 'DI-4', 'RLY-2-7', 'R', 'VV2(2)', 4, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('hall-g-volet1', 'VOLET 1', 'shutter', '3.4', 'VOLET 1', 'RTU-L.O.1.12', 'DI-5', 'RLY-2-8', 'R', 'VV3(2)', 5, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('hall-g-volet2', 'VOLET 2', 'shutter', '3.5', 'VOLET 2', 'RTU-L.O.1.12', 'DI-6', 'RLY-2-9', 'R', 'VV4(2)', 6, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('hall-g-applique', 'APPLIQUE', 'light', '3.6', 'APPLIQUE', 'RTU-L.O.1.12', 'DI-7', 'RLY-2-10', 'R', 'VV5(2)', 7, 'green', 'OK', 'OK'),
        createConfiguredDevice('hall-g-bande-led', 'BANDE LED', 'light', '3.7', 'BANDE LED', 'RTU-L.O.1.12', 'DI-8', 'RLY-2-11', 'R', 'VV6(2)', 8, 'green', 'OK', 'OK')
      ]),

      // INTER 4: SALON 2
      createConfiguredRoom('INTER-4', 'SALON 2', 'RDC', 30, [
        createConfiguredDevice('salon2-lustre1', 'LUSTRE 1', 'light', '4.1', 'LUSTRE 1', 'RTU-L.O.1.11', 'DI-11', 'RLY-2-1', 'R', 'VV8(2)', 1, 'blue', 'OK', 'OK'),
        createConfiguredDevice('salon2-lustre2', 'LUSTRE 2', 'light', '4.2', 'LUSTRE 2', 'RTU-L.O.1.11', 'DI-12', 'RLY-2-2', 'R', 'VV9(2)', 2, 'blue', 'OK', 'OK'),
        createConfiguredDevice('salon2-spots', 'SPOTS', 'light', '4.3', 'SPOTS', 'RTU-L.O.1.11', 'DI-13', 'RLY-2-3', '', 'SA', 4, 'teal', 'OK', 'OK'),
        createConfiguredDevice('salon2-clim', 'CLIM SPLIT', 'climate', '4.4', 'CLIM SPLIT', 'RTU-L.O.1.11', 'DI-14', 'RLY-2-4', 'R', 'VV10(2)', 5, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('salon2-volet1', 'VOLET 1', 'shutter', '4.5', 'VOLET 1', 'RTU-L.O.1.11', 'DI-15', 'RLY-2-5', 'R', 'VV11(2)', 6, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salon2-volet2', 'VOLET 2', 'shutter', '4.6', 'VOLET 2', 'RTU-L.O.1.11', 'DI-16', 'RLY-2-6', 'R', 'VV12(2)', 7, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salon2-applique', 'APPLIQUE', 'light', '4.7', 'APPLIQUE', 'RTU-L.O.1.11', 'DI-17', 'RLY-2-7', 'R', 'VV13(2)', 8, 'green', 'OK', 'OK')
      ]),

      // INTER 5: ESCALIER BAS
      createConfiguredRoom('INTER-5', 'ESCALIER BAS', 'RDC', 12, [
        createConfiguredDevice('escalier-lustre', 'LUSTRE', 'light', '5.1', 'LUSTRE', 'RTU-L.O.1.12', 'DI-7', 'RLY-3-5', '', 'SA', 5, 'teal', 'OK', 'OK'),
        createConfiguredDevice('escalier-spots', 'SPOTS', 'light', '5.2', 'SPOTS', 'RTU-L.O.1.12', 'DI-8', 'RLY-3-6', '', 'SA', 6, 'teal', 'OK', 'OK'),
        createConfiguredDevice('escalier-clim', 'CLIM SPLIT', 'climate', '5.3', 'CLIM SPLIT', 'RTU-L.O.1.12', 'DI-9', 'RLY-3-7', 'R', 'VV7(1)', 7, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('escalier-volet', 'VOLET', 'shutter', '5.4', 'VOLET', 'RTU-L.O.1.12', 'DI-10', 'RLY-3-8', 'R', 'VV8(1)', 8, 'green', 'OK', 'OK', { position: 0 })
      ]),

      // INTER 6: SALLE A MANGER
      createConfiguredRoom('INTER-6', 'SALLE A MANGER', 'RDC', 28, [
        createConfiguredDevice('salle-manger-lustres', 'LUSTRES', 'light', '6.1', 'LUSTRES', 'RTU-L.O.1.4', 'DI-13', 'RLY-3-7', '', 'SA', 7, 'teal', 'OK', 'OK'),
        createConfiguredDevice('salle-manger-spots', 'SPOTS', 'light', '6.2', 'SPOTS', 'RTU-L.O.1.4', 'DI-14', 'RLY-3-8', '', 'SA', 8, 'teal', 'OK', 'OK'),
        createConfiguredDevice('salle-manger-clim', 'CLIM SPLIT', 'climate', '6.3', 'CLIM SPLIT', 'RTU-L.O.1.4', 'DI-15', 'RLY-3-9', 'R', 'VV7(1)', 9, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('salle-manger-volet1', 'VOLET 1', 'shutter', '6.4', 'VOLET 1', 'RTU-L.O.1.4', 'DI-16', 'RLY-3-10', 'R', 'VV8(1)', 10, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salle-manger-volet2', 'VOLET 2', 'shutter', '6.5', 'VOLET 2', 'RTU-L.O.1.4', 'DI-17', 'RLY-3-11', 'R', 'VV9(1)', 11, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('salle-manger-applique', 'APPLIQUE', 'light', '6.6', 'APPLIQUE', 'RTU-L.O.1.4', 'DI-18', 'RLY-3-12', 'R', 'VV10(1)', 12, 'green', 'OK', 'OK'),
        createConfiguredDevice('salle-manger-bande-led', 'BANDE LED', 'light', '6.7', 'BANDE LED', 'RTU-L.O.1.4', 'DI-19', 'RLY-3-13', 'R', 'VV11(1)', 13, 'green', 'OK', 'OK')
      ]),

      // INTER 7: CUISINE
      createConfiguredRoom('INTER-7', 'CUISINE', 'RDC', 25, [
        createConfiguredDevice('cuisine-lustre', 'LUSTRE', 'light', '7.1', 'LUSTRE', 'RTU-L.O.1.4', 'DI-0', 'RLY-3-11', '', 'SA', 11, 'teal', 'OK', 'OK'),
        createConfiguredDevice('cuisine-spots', 'SPOTS', 'light', '7.2', 'SPOTS', 'RTU-L.O.1.4', 'DI-1', 'RLY-3-12', '', 'SA', 12, 'teal', 'OK', 'OK'),
        createConfiguredDevice('cuisine-clim', 'CLIM SPLIT', 'climate', '7.3', 'CLIM SPLIT', 'RTU-L.O.1.4', 'DI-2', 'RLY-3-13', 'R', 'VV2(1)', 14, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('cuisine-volet1', 'VOLET 1', 'shutter', '7.4', 'VOLET 1', 'RTU-L.O.1.4', 'DI-3', 'RLY-3-14', 'R', 'VV3(1)', 15, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('cuisine-volet2', 'VOLET 2', 'shutter', '7.5', 'VOLET 2', 'RTU-L.O.1.4', 'DI-4', 'RLY-3-15', 'R', 'VV4(1)', 16, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('cuisine-bande-led', 'BANDE LED', 'light', '7.6', 'BANDE LED', 'RTU-L.O.1.4', 'DI-5', 'RLY-3-16', 'R', 'VV5(1)', 17, 'green', 'OK', 'OK'),
        createConfiguredDevice('cuisine-applique', 'APPLIQUE', 'light', '7.7', 'APPLIQUE', 'RTU-L.O.1.4', 'DI-6', 'RLY-3-17', 'R', 'VV6(1)', 18, 'green', 'OK', 'OK')
      ]),

      // INTER 8: CHAMBRE VISITEUR
      createConfiguredRoom('INTER-8', 'CHAMBRE VISITEUR', 'RDC', 20, [
        createConfiguredDevice('visiteur-lustre', 'LUSTRE', 'light', '8.1', 'LUSTRE', 'RTU-L.O.1.6', 'DI-0', 'RLY-3-16', '', 'SA', 16, 'teal', 'OK', 'OK'),
        createConfiguredDevice('visiteur-spots', 'SPOTS', 'light', '8.2', 'SPOTS', 'RTU-L.O.1.6', 'DI-1', 'RLY-3-17', '', 'SA', 17, 'teal', 'OK', 'OK'),
        createConfiguredDevice('visiteur-clim', 'CLIM SPLIT', 'climate', '8.3', 'CLIM SPLIT', 'RTU-L.O.1.6', 'DI-2', 'RLY-3-18', 'R', 'VV12(1)', 19, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('visiteur-volet1', 'VOLET 1', 'shutter', '8.4', 'VOLET 1', 'RTU-L.O.1.6', 'DI-3', 'RLY-3-19', 'R', 'VV13(1)', 20, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('visiteur-volet2', 'VOLET 2', 'shutter', '8.5', 'VOLET 2', 'RTU-L.O.1.6', 'DI-4', 'RLY-3-20', 'R', 'VV14(1)', 21, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('visiteur-applique', 'APPLIQUE', 'light', '8.6', 'APPLIQUE', 'RTU-L.O.1.6', 'DI-5', 'RLY-3-21', 'R', 'VV15(1)', 22, 'green', 'OK', 'OK')
      ]),

      // INTER 9: BUREAU
      createConfiguredRoom('INTER-9', 'BUREAU', 'RDC', 18, [
        createConfiguredDevice('bureau-lustre', 'LUSTRE', 'light', '9.1', 'LUSTRE', 'RTU-L.O.1.5', 'DI-0', 'RLY-3-20', '', 'SA', 20, 'teal', 'OK', 'OK'),
        createConfiguredDevice('bureau-spots', 'SPOTS', 'light', '9.2', 'SPOTS', 'RTU-L.O.1.5', 'DI-1', 'RLY-3-21', '', 'SA', 21, 'teal', 'OK', 'OK'),
        createConfiguredDevice('bureau-clim', 'CLIM SPLIT', 'climate', '9.3', 'CLIM SPLIT', 'RTU-L.O.1.5', 'DI-2', 'RLY-3-22', 'R', 'VV16(1)', 23, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('bureau-volet1', 'VOLET 1', 'shutter', '9.4', 'VOLET 1', 'RTU-L.O.1.5', 'DI-3', 'RLY-3-23', 'R', 'VV17(1)', 24, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('bureau-volet2', 'VOLET 2', 'shutter', '9.5', 'VOLET 2', 'RTU-L.O.1.5', 'DI-4', 'RLY-3-24', 'R', 'VV18(1)', 25, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('bureau-applique', 'APPLIQUE', 'light', '9.6', 'APPLIQUE', 'RTU-L.O.1.5', 'DI-5', 'RLY-3-25', 'R', 'VV19(1)', 26, 'green', 'OK', 'OK'),
        createConfiguredDevice('bureau-bande-led', 'BANDE LED', 'light', '9.7', 'BANDE LED', 'RTU-L.O.1.5', 'DI-6', 'RLY-3-26', 'R', 'VV20(1)', 27, 'green', 'OK', 'OK')
      ]),

      // INTER 10: WC COULOIR
      createConfiguredRoom('INTER-10', 'WC COULOIR', 'RDC', 8, [
        createConfiguredDevice('wc-spots', 'SPOTS WC', 'light', '10.1', 'SPOTS WC', 'RTU-L.O.1.5', 'DI-12', 'RLY-3-24', '', 'SA', 24, 'teal', 'OK', 'OK'),
        createConfiguredDevice('wc-clim', 'CLIM SPLIT', 'climate', '10.2', 'CLIM SPLIT', 'RTU-L.O.1.5', 'DI-13', 'RLY-3-25', 'R', 'VV21(1)', 28, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('wc-volet', 'VOLET', 'shutter', '10.3', 'VOLET', 'RTU-L.O.1.5', 'DI-14', 'RLY-3-26', 'R', 'VV22(1)', 29, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('wc-applique', 'APPLIQUE', 'light', '10.4', 'APPLIQUE', 'RTU-L.O.1.5', 'DI-15', 'RLY-3-27', 'R', 'VV23(1)', 30, 'green', 'OK', 'OK')
      ]),

      // INTER 11: PISCINE
      createConfiguredRoom('INTER-11', 'PISCINE', 'RDC', 40, [
        createConfiguredDevice('piscine-spots', 'SPOTS PISCINE', 'light', '11.1', 'SPOTS PISCINE', 'RTU-L.O.1.6', 'DI-6', 'RLY-3-22', '', 'SA', 22, 'teal', 'OK', 'OK'),
        createConfiguredDevice('piscine-clim', 'CLIM SPLIT', 'climate', '11.2', 'CLIM SPLIT', 'RTU-L.O.1.6', 'DI-7', 'RLY-3-23', 'R', 'VV16(1)', 31, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('piscine-volet1', 'VOLET 1', 'shutter', '11.3', 'VOLET 1', 'RTU-L.O.1.6', 'DI-8', 'RLY-3-24', 'R', 'VV17(1)', 32, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('piscine-volet2', 'VOLET 2', 'shutter', '11.4', 'VOLET 2', 'RTU-L.O.1.6', 'DI-9', 'RLY-3-25', 'R', 'VV18(1)', 33, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('piscine-bande-led', 'BANDE LED', 'light', '11.5', 'BANDE LED', 'RTU-L.O.1.6', 'DI-10', 'RLY-3-26', 'R', 'VV19(1)', 34, 'green', 'OK', 'OK')
      ]),

      // INTER 12: CHAMBRE PRINCIPALE
      createConfiguredRoom('INTER-12', 'CHAMBRE PRINCIPALE', 'RDC', 35, [
        createConfiguredDevice('chambre-principale-rdc-lustre', 'LUSTRE', 'light', '12.1', 'LUSTRE', 'RTU-L.O.1.6', 'DI-11', 'RLY-3-27', '', 'SA', 27, 'teal', 'OK', 'OK'),
        createConfiguredDevice('chambre-principale-rdc-spots', 'SPOTS', 'light', '12.2', 'SPOTS', 'RTU-L.O.1.6', 'DI-12', 'RLY-3-28', '', 'SA', 28, 'teal', 'OK', 'OK'),
        createConfiguredDevice('chambre-principale-rdc-clim', 'CLIM SPLIT', 'climate', '12.3', 'CLIM SPLIT', 'RTU-L.O.1.6', 'DI-13', 'RLY-3-29', 'R', 'VV20(1)', 35, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('chambre-principale-rdc-volet1', 'VOLET 1', 'shutter', '12.4', 'VOLET 1', 'RTU-L.O.1.6', 'DI-14', 'RLY-3-30', 'R', 'VV21(1)', 36, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('chambre-principale-rdc-volet2', 'VOLET 2', 'shutter', '12.5', 'VOLET 2', 'RTU-L.O.1.6', 'DI-15', 'RLY-3-31', 'R', 'VV22(1)', 37, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('chambre-principale-rdc-applique', 'APPLIQUE', 'light', '12.6', 'APPLIQUE', 'RTU-L.O.1.6', 'DI-16', 'RLY-3-32', 'R', 'VV23(1)', 38, 'green', 'OK', 'OK')
      ]),

      // INTER 13: SPA
      createConfiguredRoom('INTER-13', 'SPA', 'RDC', 25, [
        createConfiguredDevice('spa-spots', 'SPOTS SPA', 'light', '13.1', 'SPOTS SPA', 'RTU-L.O.1.6', 'DI-17', 'RLY-3-33', '', 'SA', 33, 'teal', 'OK', 'OK'),
        createConfiguredDevice('spa-clim', 'CLIM SPLIT', 'climate', '13.2', 'CLIM SPLIT', 'RTU-L.O.1.6', 'DI-18', 'RLY-3-34', 'R', 'VV24(1)', 39, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('spa-volet1', 'VOLET 1', 'shutter', '13.3', 'VOLET 1', 'RTU-L.O.1.6', 'DI-19', 'RLY-3-35', 'R', 'VV25(1)', 40, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('spa-volet2', 'VOLET 2', 'shutter', '13.4', 'VOLET 2', 'RTU-L.O.1.6', 'DI-20', 'RLY-3-36', 'R', 'VV26(1)', 41, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('spa-bande-led', 'BANDE LED', 'light', '13.5', 'BANDE LED', 'RTU-L.O.1.6', 'DI-21', 'RLY-3-37', 'R', 'VV27(1)', 42, 'green', 'OK', 'OK')
      ]),

      // INTER 14: PISCINE 2
      createConfiguredRoom('INTER-14', 'PISCINE 2', 'RDC', 30, [
        createConfiguredDevice('piscine2-spots', 'SPOTS PISCINE 2', 'light', '14.1', 'SPOTS PISCINE 2', 'RTU-L.O.1.7', 'DI-0', 'RLY-3-38', '', 'SA', 38, 'teal', 'OK', 'OK'),
        createConfiguredDevice('piscine2-clim', 'CLIM SPLIT', 'climate', '14.2', 'CLIM SPLIT', 'RTU-L.O.1.7', 'DI-1', 'RLY-3-39', 'R', 'VV28(1)', 43, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('piscine2-volet1', 'VOLET 1', 'shutter', '14.3', 'VOLET 1', 'RTU-L.O.1.7', 'DI-2', 'RLY-3-40', 'R', 'VV29(1)', 44, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('piscine2-volet2', 'VOLET 2', 'shutter', '14.4', 'VOLET 2', 'RTU-L.O.1.7', 'DI-3', 'RLY-3-41', 'R', 'VV30(1)', 45, 'green', 'OK', 'OK', { position: 0 })
      ]),

      // INTER 15: CHAMBRE PRINCIPALE/ENTREE GARAGE
      createConfiguredRoom('INTER-15', 'CHAMBRE PRINCIPALE/ENTREE GARAGE', 'RDC', 20, [
        createConfiguredDevice('chambre-garage-spots', 'SPOTS', 'light', '15.1', 'SPOTS', 'RTU-L.O.1.7', 'DI-4', 'RLY-3-42', '', 'SA', 42, 'teal', 'OK', 'OK'),
        createConfiguredDevice('chambre-garage-clim', 'CLIM SPLIT', 'climate', '15.2', 'CLIM SPLIT', 'RTU-L.O.1.7', 'DI-5', 'RLY-3-43', 'R', 'VV31(1)', 46, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('chambre-garage-volet', 'VOLET', 'shutter', '15.3', 'VOLET', 'RTU-L.O.1.7', 'DI-6', 'RLY-3-44', 'R', 'VV32(1)', 47, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('chambre-garage-applique', 'APPLIQUE', 'light', '15.4', 'APPLIQUE', 'RTU-L.O.1.7', 'DI-7', 'RLY-3-45', 'R', 'VV33(1)', 48, 'green', 'OK', 'OK')
      ]),

      // INTER 16: SDB
      createConfiguredRoom('INTER-16', 'SDB', 'RDC', 15, [
        createConfiguredDevice('sdb-rdc-spots', 'SPOTS SDB', 'light', '16.1', 'SPOTS SDB', 'RTU-L.O.1.7', 'DI-8', 'RLY-3-46', '', 'SA', 46, 'teal', 'OK', 'OK'),
        createConfiguredDevice('sdb-rdc-clim', 'CLIM SPLIT', 'climate', '16.2', 'CLIM SPLIT', 'RTU-L.O.1.7', 'DI-9', 'RLY-3-47', 'R', 'VV34(1)', 49, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('sdb-rdc-volet', 'VOLET', 'shutter', '16.3', 'VOLET', 'RTU-L.O.1.7', 'DI-10', 'RLY-3-48', 'R', 'VV35(1)', 50, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('sdb-rdc-applique', 'APPLIQUE', 'light', '16.4', 'APPLIQUE', 'RTU-L.O.1.7', 'DI-11', 'RLY-3-49', 'R', 'VV36(1)', 51, 'green', 'OK', 'OK')
      ]),

      // INTER 17: WC
      createConfiguredRoom('INTER-17', 'WC', 'RDC', 8, [
        createConfiguredDevice('wc-rdc-spots', 'SPOTS WC', 'light', '17.1', 'SPOTS WC', 'RTU-L.O.1.7', 'DI-12', 'RLY-3-50', '', 'SA', 50, 'teal', 'OK', 'OK'),
        createConfiguredDevice('wc-rdc-clim', 'CLIM SPLIT', 'climate', '17.2', 'CLIM SPLIT', 'RTU-L.O.1.7', 'DI-13', 'RLY-3-51', 'R', 'VV37(1)', 52, 'teal', 'OK', 'OK', { temperature: 22 }),
        createConfiguredDevice('wc-rdc-volet', 'VOLET', 'shutter', '17.3', 'VOLET', 'RTU-L.O.1.7', 'DI-14', 'RLY-3-52', 'R', 'VV38(1)', 53, 'green', 'OK', 'OK', { position: 0 }),
        createConfiguredDevice('wc-rdc-applique', 'APPLIQUE', 'light', '17.4', 'APPLIQUE', 'RTU-L.O.1.7', 'DI-15', 'RLY-3-53', 'R', 'VV39(1)', 54, 'green', 'OK', 'OK')
      ])
    ],
    ETAGE: [],
    SOUS_SOL: []
  },
  totalRooms: 17, // RDC seulement pour l'instant
  totalDevices: 0 // Sera calculé automatiquement
};

// Fonction pour calculer les statistiques en temps réel
export const calculateConfigurationStats = (building: Building) => {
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
