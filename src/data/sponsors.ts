import countryGrocer from '../assets/media/sponsors/countrygrocer.png?url';
import quicksilver from '../assets/media/sponsors/quicksilver.svg?url';

export type Sponsor = { name: string; src: string; link: string; };
export const tiers: { name: string; color: string; sponsors: Sponsor[] }[] = [
    { name: 'Platinum', color: '#b9cfe2', sponsors: [
        // { name: 'Sponsor name', src: '/sponsors/logo.svg' },
    ] },
    { name: 'Gold', color: '#edb636', sponsors: [] },
    { name: 'Silver', color: '#a2a5b0', sponsors: [
        { name: 'Quicksilver', src: quicksilver, link: 'https://quicksilver.dev' },
    ] },
    { name: 'Bronze', color: '#bd7246', sponsors: [
        { name: 'Country Grocer', src: countryGrocer, link: 'https://www.countrygrocer.com' },        
    ] },
];
