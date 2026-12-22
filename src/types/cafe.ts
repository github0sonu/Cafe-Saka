export type MenuCategory =
  | 'All'
  | 'Coffee & Shakes'
  | 'Pizzas & Burgers'
  | 'Pastas & Mains'
  | 'Small Plates'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  isVeg: boolean;
  isSignature?: boolean;
  prepMinutes: number;
  image?: string;
}

export interface BagEntry {
  item: MenuItem;
  quantity: number;
}

export type WorkshopCategory = 'All' | 'Ceramics' | 'Painting' | 'Botanical & Scent';

export interface Workshop {
  id: string;
  title: string;
  category: Exclude<WorkshopCategory, 'All'>;
  schedule: string;
  duration: string;
  price: number;
  spotsLeft: number;
  includes: string;
  description: string;
  featured?: boolean;
  image?: string;
}

export type ReviewTopic = 'All' | 'Coffee & Food' | 'Ambiance' | 'Workshops' | 'Service';

export interface ReviewHighlight {
  id: string;
  topic: Exclude<ReviewTopic, 'All'>;
  rating: number;
  quote: string;
  source: string;
  visitContext: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  aspect: 'wide' | 'standard';
}

export type ReservationKind = 'table' | 'workshop';

export interface ReservationDraft {
  kind: ReservationKind;
  workshopId: string;
  fullName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seating: 'Window Park View' | 'Main Coffee Bar' | 'Quiet Corner';
  notes: string;
}

export interface SavedReservation extends ReservationDraft {
  code: string;
  workshopTitle?: string;
  createdAt: string;
}

export interface ReservationErrors {
  fullName?: string;
  phone?: string;
  date?: string;
  guests?: string;
  workshopId?: string;
}
