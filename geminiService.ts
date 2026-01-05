
import { Bird, BirdListItem } from "./types";

const API_KEY = '535dbc09-7374-4211-a026-e5e635174637';
// Updated to the correct endpoint provided in the working example
const BASE_URL = 'https://nuthatch.lastelm.software/v2/birds';

const CATEGORY_MAP: Record<string, string> = {
  'Songbirds': 'Troglodytidae',
  'Birds of Prey': 'Accipitridae',
  'Waterfowl': 'Anatidae',
  'Tropical Birds': 'Psittacidae',
  'Hummingbirds': 'Trochilidae',
  'Owls': 'Strigidae',
  'Penguins': 'Spheniscidae'
};

async function fetchFromApi(params: string): Promise<any> {
  try {
    const url = `${BASE_URL}?${params}`;
    console.debug(`Fetching from: ${url}`);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'api-key': API_KEY,
        'Accept': 'application/json'
      }
    });
    
    if (!response.ok) {
      // Log the specific error to help with debugging
      const errorBody = await response.text().catch(() => 'No error body');
      console.error(`API Request Failed: ${response.status} ${response.statusText}`, errorBody);
      throw new Error(`API Error ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("Fetch operation encountered an error:", error);
    throw error;
  }
}

export async function fetchBirdsByCategory(category: string): Promise<BirdListItem[]> {
  try {
    const family = CATEGORY_MAP[category] || 'Troglodytidae';
    // The API uses 'family' as a filter and 'hasImg=true' to ensure we get visual results
    const data = await fetchFromApi(`family=${family}&hasImg=true`);
    
    if (!data || !data.entities) return [];
    
    return data.entities.map((b: any) => ({
      commonName: b.name || 'Unknown Bird',
      scientificName: b.sciName || 'N/A',
      shortDescription: b.status ? `Conservation Status: ${b.status}` : 'No status available',
      imageUrl: b.images && b.images.length ? b.images[0] : null
    }));
  } catch (error) {
    console.error("Error fetching bird list:", error);
    return [];
  }
}

export async function fetchBirdDetail(name: string): Promise<Bird | null> {
  try {
    // Search by name to find the specific entity
    const data = await fetchFromApi(`search=${encodeURIComponent(name)}`);
    const b = data.entities && data.entities.find((e: any) => e.name === name) || (data.entities && data.entities[0]);
    
    if (!b) return null;

    return {
      id: b.id?.toString() || Math.random().toString(),
      commonName: b.name,
      scientificName: b.sciName,
      family: b.family || 'Unknown',
      order: b.order || 'Unknown',
      description: b.description || `The ${b.name} (${b.sciName}) is a bird species from the ${b.family} family. This species is currently categorized as ${b.status || 'Unknown status'} in terms of conservation.`,
      habitat: b.habitat || 'Forests, woodlands, and diverse terrains.',
      diet: b.diet || 'Insects, seeds, and small invertebrates.',
      wingspan: b.lengthMin && b.lengthMax ? `${b.lengthMin}-${b.lengthMax} cm` : 'Not recorded',
      conservationStatus: b.status || 'Unknown',
      funFacts: b.region && b.region.length ? [
        `Commonly found in: ${b.region.join(', ')}.`,
        `Belongs to the order ${b.order}.`,
        `Identified by the scientific name ${b.sciName}.`
      ] : [
        `A member of the ${b.family} family.`,
        `Known scientifically as ${b.sciName}.`,
        `Population status is currently marked as ${b.status || 'monitored'}.`
      ],
      imageUrl: b.images && b.images.length ? b.images[0] : undefined
    };
  } catch (error) {
    console.error("Error fetching bird detail:", error);
    return null;
  }
}

export async function searchBirds(query: string): Promise<BirdListItem[]> {
  try {
    const data = await fetchFromApi(`search=${encodeURIComponent(query)}&hasImg=true`);
    if (!data || !data.entities) return [];
    
    return data.entities.map((b: any) => ({
      commonName: b.name,
      scientificName: b.sciName,
      shortDescription: `Status: ${b.status || 'Unknown'}`,
      imageUrl: b.images && b.images.length ? b.images[0] : null
    }));
  } catch (error) {
    console.error("Error searching birds:", error);
    return [];
  }
}
