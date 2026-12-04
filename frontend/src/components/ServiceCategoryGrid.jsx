import {
  BrickWall,
  Hammer,
  Wrench,
  Grid2x2,
  Zap,
  Paintbrush,
  Trees,
  Truck,
  Cog,
  HardHat,
  Flame,
  Wind,
  Briefcase,
  Layers,
  Armchair,
  Droplets,
  Container,
  Maximize2,
  LayoutGrid,
  Settings,
  Sofa,
  Sparkles,
  Car,
  Cctv,
  Blinds,
  Sun,
  PackageOpen,
  Bug,
  Building2,
  HammerIcon,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/ServiceCategoryGrid.css';

const SERVICE_CATEGORIES = [
  { id: 'masons', labelKey: 'srvMasons', filterValue: 'Masonry', icon: BrickWall },
  { id: 'carpenters', labelKey: 'srvCarpenters', filterValue: 'Carpenter', icon: Hammer },
  { id: 'plumbers', labelKey: 'srvPlumbers', filterValue: 'Plumber', icon: Wrench },
  { id: 'tile', labelKey: 'srvTile', filterValue: 'Tile', icon: Grid2x2 },
  { id: 'electricians', labelKey: 'srvElectricians', filterValue: 'Electrician', icon: Zap },
  { id: 'painters', labelKey: 'srvPainters', filterValue: 'Painter', icon: Paintbrush },
  { id: 'landscaping', labelKey: 'srvLandscaping', filterValue: 'Landscaping', icon: Trees },
  { id: 'stones', labelKey: 'srvStones', filterValue: 'Stones', icon: Truck },
  { id: 'equipment', labelKey: 'srvEquipment', filterValue: 'Equipment', icon: Cog },
  { id: 'contractors', labelKey: 'srvContractors', filterValue: 'Contractor', icon: HardHat },
  { id: 'welding', labelKey: 'srvWelding', filterValue: 'Welding', icon: Flame },
  { id: 'ac', labelKey: 'srvAc', filterValue: 'AC', icon: Wind },
  { id: 'professionals', labelKey: 'srvProfessionals', filterValue: 'Professional', icon: Briefcase },
  { id: 'concrete', labelKey: 'srvConcrete', filterValue: 'Concrete', icon: Layers },
  { id: 'cushion', labelKey: 'srvCushion', filterValue: 'Cushion', icon: Armchair },
  { id: 'gully', labelKey: 'srvGully', filterValue: 'Gully', icon: Droplets },
  { id: 'well', labelKey: 'srvWell', filterValue: 'Well', icon: Container },
  { id: 'aluminium', labelKey: 'srvAluminium', filterValue: 'Aluminium', icon: Maximize2 },
  { id: 'ceiling', labelKey: 'srvCeiling', filterValue: 'Ceiling', icon: LayoutGrid },
  { id: 'rent-tools', labelKey: 'srvRentTools', filterValue: 'Tools', icon: Settings },
  { id: 'chair-weavers', labelKey: 'srvChairWeavers', filterValue: 'Chair', icon: Sofa },
  { id: 'cleaners', labelKey: 'srvCleaners', filterValue: 'Cleaner', icon: Sparkles },
  { id: 'vehicle', labelKey: 'srvVehicle', filterValue: 'Vehicle', icon: Car },
  { id: 'cctv', labelKey: 'srvCctv', filterValue: 'CCTV', icon: Cctv },
  { id: 'curtains', labelKey: 'srvCurtains', filterValue: 'Curtain', icon: Blinds },
  { id: 'solar', labelKey: 'srvSolar', filterValue: 'Solar', icon: Sun },
  { id: 'movers', labelKey: 'srvMovers', filterValue: 'Mover', icon: PackageOpen },
  { id: 'pest', labelKey: 'srvPest', filterValue: 'Pest', icon: Bug },
  { id: 'demolishers', labelKey: 'srvDemolishers', filterValue: 'Demolish', icon: Building2 },
  { id: 'repairs-others', labelKey: 'srvRepairsOthers', filterValue: '', icon: HammerIcon },
];

export default function ServiceCategoryGrid({
  onSelectCategory,
  searchTerm = '',
  selectedCategoryId = '',
  onViewAll = () => {},
}) {
  const { t } = useLanguage();

  const filteredCategories = SERVICE_CATEGORIES.filter((service) => {
    const localizedLabel = t(service.labelKey).toLowerCase();
    const query = searchTerm.trim().toLowerCase();
    return (
      localizedLabel.includes(query) ||
      service.filterValue.toLowerCase().includes(query)
    );
  });

  return (
    <section className="services-grid-wrapper">
      <div className="services-grid-header">
        <div className="services-title-block">
          <span className="services-accent-bar" />
          <div>
            <h2>{t('gridTitle')}</h2>
            <p>{t('gridSubtitle')}</p>
          </div>
        </div>

        <button type="button" className="view-all-services-btn" onClick={onViewAll}>
          {t('gridViewAllBtn')} <ArrowRight size={15} />
        </button>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="services-empty-search">
          {t('gridEmptySearch')} "{searchTerm}".
        </div>
      ) : (
        <div className="services-icon-grid">
          {filteredCategories.map((service) => {
            const IconComponent = service.icon;
            const isSelected = selectedCategoryId === service.id;
            const label = t(service.labelKey);
            return (
              <button
                key={service.id}
                type="button"
                className={`service-icon-card ${isSelected ? 'active-category-card' : ''}`}
                onClick={() => onSelectCategory({ ...service, label })}
              >
                <div className="service-icon-circle">
                  <IconComponent size={22} strokeWidth={1.85} />
                </div>
                <span className="service-icon-label">{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}