
import React from 'react';
import { InvitationDetails, RsvpStatus, Guest, EventType } from '../types';

// Import actual templates
import ElegantWeddingTemplate from '../components/templates/wedding/ElegantWeddingTemplate';
import TraditionalWeddingTemplate from '../components/templates/wedding/TraditionalWeddingTemplate';
import XvNeonPartyTemplate from '../components/templates/xv/XvNeonPartyTemplate';
import BirthdayJungleAdventureTemplate from '../components/templates/birthday/BirthdayJungleAdventureTemplate';
import PiratePartyTemplate from '@/components/templates/birthday/PiratePartyTemplate';

export interface TemplateComponentProps {
    invitation: InvitationDetails;
    guestToRsvp?: Guest;
    onRsvp: (status: RsvpStatus, attendees: number, message: string) => void;
}

interface Template {
    id: string;
    name: string;
    thumbnailUrl: string;
    component: React.FC<TemplateComponentProps>;
}

const PlaceholderTemplate: React.FC<{ name: string }> = ({ name }) => {
    return React.createElement(
        'div',
        { className: 'p-8 text-center bg-gray-100' },
        React.createElement(
            'h1',
            { className: 'text-2xl font-bold' },
            `Plantilla: ${name}`
        ),
        React.createElement(
            'p',
            { className: 'mt-4' },
            'Este es un componente de marcador de posición. Reemplazar con el diseño real.'
        )
    );
};


export const templateCatalog: Record<EventType, Template[]> = {
    wedding: [
        { id: 'wedding-elegant', name: 'Boda Elegante', thumbnailUrl: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=400', component: ElegantWeddingTemplate },
        { id: 'wedding-traditional', name: 'Boda Tradicional', thumbnailUrl: 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=400', component: TraditionalWeddingTemplate },
        { id: 'wedding-rustic', name: 'Boda Rústica', thumbnailUrl: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Boda Rústica"}) },
        { id: 'wedding-minimalist', name: 'Boda Minimalista', thumbnailUrl: 'https://images.pexels.com/photos/3916455/pexels-photo-3916455.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Boda Minimalista"}) },
        { id: 'wedding-beach', name: 'Boda en la Playa', thumbnailUrl: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Boda en la Playa"}) },
    ],
    xv: [
        { id: 'xv-neon-party', name: 'Fiesta Neón', thumbnailUrl: 'https://images.pexels.com/photos/1805416/pexels-photo-1805416.jpeg?auto=compress&cs=tinysrgb&w=400', component: XvNeonPartyTemplate },
        { id: 'xv-princess', name: 'Princesa de Gala', thumbnailUrl: 'https://images.pexels.com/photos/1729931/pexels-photo-1729931.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Princesa de Gala"}) },
        { id: 'xv-boho-chic', name: 'Boho Chic', thumbnailUrl: 'https://images.pexels.com/photos/1640092/pexels-photo-1640092.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Boho Chic"}) },
        { id: 'xv-modern-minimalist', name: 'Moderno Minimalista', thumbnailUrl: 'https://images.pexels.com/photos/2774567/pexels-photo-2774567.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Moderno Minimalista"}) },
        { id: 'xv-vintage', name: 'Vintage Glam', thumbnailUrl: 'https://images.pexels.com/photos/1315917/pexels-photo-1315917.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Vintage Glam"}) },
    ],
    birthday: [
        { id: 'birthday-pirate-party', name: 'Fiesta Pirat', thumbnailUrl: 'https://i.imgur.com/c1O4sJm.png', component: PiratePartyTemplate },
        { id: 'birthday-jungle-adventure', name: 'Aventura en la Selva', thumbnailUrl: 'https://images.pexels.com/photos/6692123/pexels-photo-6692123.jpeg?auto=compress&cs=tinysrgb&w=400', component: BirthdayJungleAdventureTemplate },
        { id: 'birthday-space-odyssey', name: 'Odisea Espacial', thumbnailUrl: 'https://images.pexels.com/photos/41162/moon-landing-apollo-11-nasa-buzz-aldrin-41162.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Odisea Espacial"}) },
        { id: 'birthday-superhero', name: 'Súper Héroes', thumbnailUrl: 'https://images.pexels.com/photos/165438/pexels-photo-165438.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Súper Héroes"}) },
        { id: 'birthday-dinosaur', name: 'Dino-Mita', thumbnailUrl: 'https://images.pexels.com/photos/1484677/pexels-photo-1484677.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Dino-Mita"}) },
        { id: 'birthday-unicorn', name: 'Magia de Unicornios', thumbnailUrl: 'https://images.pexels.com/photos/1329571/pexels-photo-1329571.jpeg?auto=compress&cs=tinysrgb&w=400', component: (props) => React.createElement(PlaceholderTemplate, {name: "Magia de Unicornios"}) },
    ],
};
