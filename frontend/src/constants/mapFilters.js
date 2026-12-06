// Filters used in the "Technicians on Map" section of the user dashboard.
// Keep SERVICE_FILTERS in sync with SERVICE_CATEGORIES in ServiceCategoryGrid.jsx.

export const SERVICE_FILTERS = [
  { labelKey: 'srvMasons', value: 'Masonry' },
  { labelKey: 'srvCarpenters', value: 'Carpenter' },
  { labelKey: 'srvPlumbers', value: 'Plumber' },
  { labelKey: 'srvTile', value: 'Tile' },
  { labelKey: 'srvElectricians', value: 'Electrician' },
  { labelKey: 'srvPainters', value: 'Painter' },
  { labelKey: 'srvLandscaping', value: 'Landscaping' },
  { labelKey: 'srvStones', value: 'Stones' },
  { labelKey: 'srvEquipment', value: 'Equipment' },
  { labelKey: 'srvContractors', value: 'Contractor' },
  { labelKey: 'srvWelding', value: 'Welding' },
  { labelKey: 'srvAc', value: 'AC' },
  { labelKey: 'srvProfessionals', value: 'Professional' },
  { labelKey: 'srvConcrete', value: 'Concrete' },
  { labelKey: 'srvCushion', value: 'Cushion' },
  { labelKey: 'srvGully', value: 'Gully' },
  { labelKey: 'srvWell', value: 'Well' },
  { labelKey: 'srvAluminium', value: 'Aluminium' },
  { labelKey: 'srvCeiling', value: 'Ceiling' },
  { labelKey: 'srvRentTools', value: 'Tools' },
  { labelKey: 'srvChairWeavers', value: 'Chair' },
  { labelKey: 'srvCleaners', value: 'Cleaner' },
  { labelKey: 'srvVehicle', value: 'Vehicle' },
  { labelKey: 'srvCctv', value: 'CCTV' },
  { labelKey: 'srvCurtains', value: 'Curtain' },
  { labelKey: 'srvSolar', value: 'Solar' },
  { labelKey: 'srvMovers', value: 'Mover' },
  { labelKey: 'srvPest', value: 'Pest' },
  { labelKey: 'srvDemolishers', value: 'Demolish' },
];

export const SRI_LANKA_DISTRICTS = [
  'Ampara',
  'Anuradhapura',
  'Badulla',
  'Batticaloa',
  'Colombo',
  'Galle',
  'Gampaha',
  'Hambantota',
  'Jaffna',
  'Kalutara',
  'Kandy',
  'Kegalle',
  'Kilinochchi',
  'Kurunegala',
  'Mannar',
  'Matale',
  'Matara',
  'Monaragala',
  'Mullaitivu',
  'Nuwara Eliya',
  'Polonnaruwa',
  'Puttalam',
  'Ratnapura',
  'Trincomalee',
  'Vavuniya',
];

// Older technician records only have a "city". This maps common cities to their
// district so the district filter still finds them. Records that already have a
// "district" value use that instead.
const CITY_TO_DISTRICT = {
  nugegoda: 'Colombo',
  dehiwala: 'Colombo',
  'mount lavinia': 'Colombo',
  maharagama: 'Colombo',
  rajagiriya: 'Colombo',
  battaramulla: 'Colombo',
  kotte: 'Colombo',
  'sri jayawardenepura kotte': 'Colombo',
  moratuwa: 'Colombo',
  piliyandala: 'Colombo',
  homagama: 'Colombo',
  kaduwela: 'Colombo',
  boralesgamuwa: 'Colombo',
  negombo: 'Gampaha',
  wattala: 'Gampaha',
  kelaniya: 'Gampaha',
  kadawatha: 'Gampaha',
  ja_ela: 'Gampaha',
  'ja-ela': 'Gampaha',
  ragama: 'Gampaha',
  panadura: 'Kalutara',
  horana: 'Kalutara',
  peradeniya: 'Kandy',
};

export const getTechDistrict = (tech) => {
  const explicit = (tech.district || '').trim();
  if (explicit) return explicit;
  const city = (tech.city || '').trim();
  return CITY_TO_DISTRICT[city.toLowerCase()] || city;
};