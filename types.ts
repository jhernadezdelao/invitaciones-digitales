
export type EventType = 'wedding' | 'xv' | 'birthday';

export interface ItineraryItem {
  time: string;
  activity: string;
  description?: string;
}

export interface SpecialMention {
  title: string;
  names: string[];
}

export interface InvitationDetails {
  id: string;
  eventType: EventType;
  template: string; // e.g., 'wedding-elegant', 'xv-neon-party'
  eventName: string;
  hostNames: string;
  mainDate: string;
  mainTime: string;
  mainLocation: string;
  mainLocationUrl: string;
  welcomeMessage: string;
  mainPhotoUrl: string;
  status: 'Borrador' | 'Publicada';
  
  
  // Optional Fields
  musicUrl?: string;
  additionalDetails?: string;
  secondaryLocation?: string;
  secondaryLocationUrl?: string;
  photoGalleryUrls?: string[];
  giftRegistryUrl?: string;
  hashtag?: string;
  itinerary?: ItineraryItem[];
   
  // Wedding Specific
  parents_bride?: string[];
  parents_groom?: string[];
  specialMentions?: SpecialMention[]; // For best men, bridesmaids etc.

  // XV Specific
  padrinos?: SpecialMention[];
  courtOfHonor?: SpecialMention[];
}

export enum RsvpStatus {
  Confirmed = "Sí Asistiré",
  Declined = "No Podré Asistir",
  Pending = "Pendiente",
}

export interface Guest {
  id: string;
  invitationId: string;
  name: string;
  rsvpStatus: RsvpStatus;
  attendees: number;
  message?: string;
}
