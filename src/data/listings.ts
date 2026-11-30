export type City = 'Hyderabad' | 'Pune' | 'Bangalore';
export type Furnishing = 'Furnished' | 'Semi-furnished' | 'Unfurnished';
export type RentalPlan = { bhk: number; furnishing: Furnishing; rent: number; area: number; suggestedOccupants: number };
export type Listing = {
  id: string; city: City; title: string; neighborhood: string; rent: number; beds: number;
  baths: number; area: number; furnished: boolean; commute: number; distance: number;
  score: number; image: string; amenities: string[]; tags: string[]; description: string;
  safety: 'High' | 'Good' | 'Moderate'; verified: boolean; lat: number; lng: number; plans: RentalPlan[];
};

const images = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
];

const cityData: Record<City, { neighborhoods: string[]; baseRent: number; lat: number; lng: number }> = {
  Hyderabad: { neighborhoods: ['HITEC City', 'Gachibowli', 'Kondapur', 'Madhapur', 'Kukatpally'], baseRent: 28500, lat: 17.4483, lng: 78.3915 },
  Pune: { neighborhoods: ['Hinjewadi', 'Kharadi', 'Viman Nagar', 'Baner', 'Wakad'], baseRent: 26000, lat: 18.5913, lng: 73.7389 },
  Bangalore: { neighborhoods: ['Whitefield', 'Koramangala', 'Indiranagar', 'HSR Layout', 'Bellandur'], baseRent: 31500, lat: 12.9716, lng: 77.6412 },
};

const amenitySets = [
  ['Power backup', 'Gym', 'Covered parking'],
  ['Pet friendly', 'Balcony', '24/7 security'],
  ['Coworking lounge', 'Swimming pool', 'Metro access'],
  ['Furnished kitchen', 'Laundry', 'Gated community'],
];

export const listings: Listing[] = (Object.entries(cityData) as [City, typeof cityData[City]][]).flatMap(([city, data]) =>
  Array.from({ length: 20 }, (_, index) => {
    const beds = index % 5 === 0 ? 3 : index % 3 === 0 ? 1 : 2;
    const neighborhood = data.neighborhoods[index % data.neighborhoods.length];
    const rent = data.baseRent + ((index * 1750) % 12500) - (beds === 1 ? 5500 : 0);
    const commute = 12 + ((index * 7) % 31);
    const plans: RentalPlan[] = [1, 2, 3].filter((bhk) => bhk <= (beds === 1 ? 2 : 3)).flatMap((bhk) =>
      (['Furnished', 'Semi-furnished', 'Unfurnished'] as Furnishing[]).map((furnishing, planIndex) => {
        const base = data.baseRent + ((index * 1750) % 12500) + (bhk - 2) * 8500;
        const furnishingAdjustment = furnishing === 'Furnished' ? 5000 : furnishing === 'Semi-furnished' ? 2200 : 0;
        return { bhk, furnishing, rent: Math.max(14000, base + furnishingAdjustment), area: 560 + bhk * 360 + (index % 4) * 35, suggestedOccupants: bhk * 2 };
      }),
    );
    return {
      id: `${city.toLowerCase()}-${index + 1}`, city, neighborhood,
      title: `${beds}BHK ${index % 2 ? 'sunlit' : 'modern'} apartment in ${neighborhood}`,
      rent, beds, baths: beds === 1 ? 1 : 2, area: beds === 1 ? 720 + index * 7 : 1040 + index * 13,
      furnished: index % 3 !== 1, commute, distance: Math.round((commute / 18) * 10) / 10,
      score: 92 - ((index * 3) % 17), image: images[index % images.length],
      amenities: amenitySets[index % amenitySets.length], tags: index % 3 === 1 ? ['Best value'] : ['Top match'],
      description: `A thoughtfully planned home with natural light, practical storage, and easy access to ${neighborhood}'s daily essentials.`,
      safety: index % 5 === 0 ? 'High' : index % 4 === 0 ? 'Good' : 'High', verified: index % 6 !== 0,
      lat: data.lat + ((index % 5) - 2) * 0.012, lng: data.lng + ((index % 4) - 1.5) * 0.014,
      plans,
    } satisfies Listing;
  }),
);
