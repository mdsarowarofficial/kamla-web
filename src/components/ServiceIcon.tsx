import {
  BedDouble, Bike, Bird, Blocks, Briefcase, HardHat, HeartHandshake, Package, Pill,
  ShoppingBag, ShoppingBasket, Stethoscope, Utensils, Wheat, Wrench, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  bed: BedDouble, bike: Bike, bird: Bird, blocks: Blocks, briefcase: Briefcase, "hard-hat": HardHat,
  "heart-handshake": HeartHandshake, package: Package, pill: Pill, "shopping-bag": ShoppingBag,
  "shopping-basket": ShoppingBasket, stethoscope: Stethoscope, utensils: Utensils, wheat: Wheat, wrench: Wrench,
};

export function ServiceIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = map[name] ?? Package;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}
