export interface ObjectItem {
  id: string;
  name: string;
  material: string;
  technique: string;
  price: string;
  placeholder: string;
  src: string;
}

export interface CraftsmanItem {
  id: string;
  name: string;
  craft: string;
  origin: string;
  bio: string;
  placeholder: string;
  src: string;
}

export interface NavItem {
  label: string;
  href: string;
}
