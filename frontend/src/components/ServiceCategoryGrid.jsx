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
} from 'lucide-react';
import '../styles/ServiceCategoryGrid.css';

const SERVICE_CATEGORIES = [
  { id: 'masons', label: 'Masons', filterValue: 'Masonry', icon: BrickWall },
  { id: 'carpenters', label: 'Carpenters', filterValue: 'Carpenter', icon: Hammer },
  { id: 'plumbers', label: 'Plumbers', filterValue: 'Plumber', icon: Wrench },
  { id: 'tile', label: 'Tile', filterValue: 'Tile', icon: Grid2x2 },
  { id: 'electricians', label: 'Electricians', filterValue: 'Electrician', icon: Zap },
  { id: 'painters', label: 'Painters', filterValue: 'Painter', icon: Paintbrush },
  { id: 'landscaping', label: 'Landscaping', filterValue: 'Landscaping', icon: Trees },
  { id: 'stones', label: 'Stones/ Sand/ Soil', filterValue: 'Stones', icon: Truck },
  { id: 'equipment', label: 'Equipment Repairing', filterValue: 'Equipment', icon: Cog },
  { id: 'contractors', label: 'Contractors', filterValue: 'Contractor', icon: HardHat },
  { id: 'welding', label: 'Welding', filterValue: 'Welding', icon: Flame },
  { id: 'ac', label: 'A/C', filterValue: 'AC', icon: Wind },
  { id: 'professionals', label: 'Professionals', filterValue: 'Professional', icon: Briefcase },
  { id: 'concrete', label: 'Concrete Slab', filterValue: 'Concrete', icon: Layers },
  { id: 'cushion', label: 'Cushion Works', filterValue: 'Cushion', icon: Armchair },
  { id: 'gully', label: 'Gully Bowser', filterValue: 'Gully', icon: Droplets },
  { id: 'well', label: 'Well', filterValue: 'Well', icon: Container },
  { id: 'aluminium', label: 'Aluminium', filterValue: 'Aluminium', icon: Maximize2 },
  { id: 'ceiling', label: 'Ceiling', filterValue: 'Ceiling', icon: LayoutGrid },
  { id: 'rent-tools', label: 'Rent Tools', filterValue: 'Tools', icon: Settings },
  { id: 'chair-weavers', label: 'Chair Weavers', filterValue: 'Chair', icon: Sofa },
  { id: 'cleaners', label: 'Cleaners', filterValue: 'Cleaner', icon: Sparkles },
  { id: 'vehicle', label: 'Vehicle Repairs', filterValue: 'Vehicle', icon: Car },
  { id: 'cctv', label: 'CCTV', filterValue: 'CCTV', icon: Cctv },
  { id: 'curtains', label: 'Curtains', filterValue: 'Curtain', icon: Blinds },
  { id: 'solar', label: 'Solar Panel Fixing', filterValue: 'Solar', icon: Sun },
  { id: 'movers', label: 'Movers', filterValue: 'Mover', icon: PackageOpen },
  { id: 'pest', label: 'Pest Control', filterValue: 'Pest', icon: Bug },
  { id: 'demolishers', label: 'House Demolishers', filterValue: 'Demolish', icon: Building2 },
  { id: 'repairs-others', label: 'Repairs & Others', filterValue: '', icon: HammerIcon },
];

export default function ServiceCategoryGrid({ onSelectCategory }) {
  return (
    <section className="services-grid-wrapper">
      <div className="services-grid-header">
        <span className="services-grid-eyebrow">BROWSE ALL SERVICES</span>
        <h2>What do you need help with today?</h2>
        <p>Select a service category to find verified technicians near you.</p>
      </div>

      <div className="services-icon-grid">
        {SERVICE_CATEGORIES.map((service) => {
          const IconComponent = service.icon;
          return (
            <button
              key={service.id}
              type="button"
              className="service-icon-card"
              onClick={() => onSelectCategory(service)}
            >
              <div className="service-icon-circle">
                <IconComponent size={28} strokeWidth={1.8} />
              </div>
              <span className="service-icon-label">{service.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}