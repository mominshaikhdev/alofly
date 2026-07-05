export interface Destination {
  name: string;
  price: string;
  flag: string;
  image: string;
  type: 'popular' | 'regional';
}

export interface CountryListItem {
  name: string;
  price: string;
  flag: string;
}

export const DESTINATIONS: Destination[] = [
  { name: 'Japan', price: '3.99', flag: '🇯🇵', type: 'popular', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&fit=crop&q=80' },
  { name: 'United States', price: '3.99', flag: '🇺🇸', type: 'popular', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&fit=crop&q=80' },
  { name: 'Thailand', price: '3.99', flag: '🇹🇭', type: 'popular', image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400&fit=crop&q=80' },
  { name: 'United Kingdom', price: '3.99', flag: '🇬🇧', type: 'popular', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?w=400&fit=crop&q=80' },
  { name: 'France', price: '3.99', flag: '🇫🇷', type: 'popular', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&fit=crop&q=80' },
  { name: 'United Arab Emirates', price: '3.99', flag: '🇦🇪', type: 'popular', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&fit=crop&q=80' },
  { name: 'Indonesia', price: '3.99', flag: '🇮🇩', type: 'popular', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&fit=crop&q=80' },
  { name: 'Malaysia', price: '3.99', flag: '🇲🇾', type: 'popular', image: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?w=400&fit=crop&q=80' },
  { name: 'Asia Pacific', price: '9.99', flag: '🌏', type: 'regional', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&fit=crop&q=80' },
  { name: 'European Union', price: '8.99', flag: '🇪🇺', type: 'regional', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&fit=crop&q=80' },
  { name: 'Latin America', price: '12.99', flag: '🌎', type: 'regional', image: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=400&fit=crop&q=80' },
  { name: 'North America', price: '9.99', flag: '🗺️', type: 'regional', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&fit=crop&q=80' },
];

export const COUNTRY_LIST: CountryListItem[] = [
  { name: 'Thailand', price: '1.52', flag: '🇹🇭' },
  { name: 'Mexico', price: '1.45', flag: '🇲🇽' },
  { name: 'United Kingdom', price: '1.75', flag: '🇬🇧' },
  { name: 'Canada', price: '1.30', flag: '🇨🇦' },
  { name: 'Australia', price: '1.60', flag: '🇦🇺' },
  { name: 'Germany', price: '1.80', flag: '🇩🇪' },
  { name: 'France', price: '1.55', flag: '🇫🇷' },
  { name: 'Japan', price: '1.65', flag: '🇯🇵' },
  { name: 'Brazil', price: '1.50', flag: '🇧🇷' },
  { name: 'India', price: '1.40', flag: '🇮🇳' },
];

export function getFlagUrl(countryName: string): string {
  const mapping: { [key: string]: string } = {
    'Japan': 'jp',
    'United States': 'us',
    'Thailand': 'th',
    'United Kingdom': 'gb',
    'France': 'fr',
    'United Arab Emirates': 'ae',
    'Indonesia': 'id',
    'Malaysia': 'my',
    'Mexico': 'mx',
    'Canada': 'ca',
    'Australia': 'au',
    'Germany': 'de',
    'Brazil': 'br',
    'India': 'in',
    'Spain': 'es',
    'Morocco': 'ma',
    'Tunisia': 'tn',
    'Italy': 'it',
    'Turkey': 'tr',
    'Oman': 'om',
    'European Union': 'eu',
    'Asia Pacific': 'un',
    'Latin America': 'un',
    'North America': 'un'
  };
  const code = mapping[countryName];
  if (code) {
    return `https://flagcdn.com/w40/${code}.png`;
  }
  return 'https://flagcdn.com/w40/un.png';
}

export interface SearchResult {
  name: string;
  flag: string;
  price: string;
  type: 'popular' | 'regional' | 'country';
}

export function searchDestinations(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];

  const q = query.toLowerCase().trim();

  const popularResults: SearchResult[] = DESTINATIONS
    .filter(d => d.name.toLowerCase().includes(q))
    .map(d => ({ name: d.name, flag: d.flag, price: d.price, type: d.type }));

  const countryResults: SearchResult[] = COUNTRY_LIST
    .filter(c => c.name.toLowerCase().includes(q) && !popularResults.some(p => p.name === c.name))
    .map(c => ({ name: c.name, flag: c.flag, price: c.price, type: 'country' as const }));

  return [...popularResults, ...countryResults];
}
