import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  cacheInterval: number
  cache: Cache

  constructor(cacheInterval: number) {
    this.cacheInterval = cacheInterval
    this.cache = new Cache(this.cacheInterval)
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const locations = this.cache.get(pageURL as string)

    if (locations){
      return locations.val as ShallowLocations
    }

    try{
      const response = await fetch(pageURL ?  pageURL : "https://pokeapi.co/api/v2/location-area")
      if (!response.ok) throw new Error(`failed to fetch locations: ${response.status}`)
      const locations = await response.json()
      this.cache.add(pageURL as string,{createdAt: Date.now(), val: locations})
      return locations
    }catch(e){
      throw new Error(`Error fetching locations: ${(e as Error).message}`)
    }
    
  }

  async fetchLocation(locationName?: string): Promise<SingleLocation> {
    try{
      const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`)
      if (!response.ok) throw new Error(`failed to fetch locations: ${response.status}`)
      const location = await response.json()
      return location
    }catch(e){
      throw new Error(`Error fetching locations: ${(e as Error).message}`)
    }
    
  }

  async fetchPokemon(name: string): Promise<Pokemon>{
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`
    console.log(url)
    try{
      const response = await fetch(url)
      if (!response.ok) throw new Error(`failed to fetch pokemon: ${response.status}`)
      const pokemon = await response.json()
      return pokemon
    }catch(e){
       throw new Error(`Error fetching pokemon: ${(e as Error).message}`)
    }
     
  }

  closeCache(){
    this.cache.stopReapLoop()
  }
}

export type ShallowLocations = {
  count: number,
  next: string,
  previous: null,
  results: {
    name: string,
    url: string
  }[]
};

export interface SingleLocation {
    id:                     number;
    name:                   string;
    game_index:             number;
    encounter_method_rates: EncounterMethodRate[];
    location:               Location;
    names:                  Name[];
    pokemon_encounters:     PokemonEncounter[];
}

export interface EncounterMethodRate {
    encounter_method: Location;
    version_details:  EncounterMethodRateVersionDetail[];
}

export interface Location {
    name: string;
    url:  string;
}

export interface EncounterMethodRateVersionDetail {
    rate:    number;
    version: Location;
}

export interface Name {
    name:     string;
    language: Location;
}

export interface PokemonEncounter {
    pokemon:         Location;
    version_details: PokemonEncounterVersionDetail[];
}

export interface PokemonEncounterVersionDetail {
    version:           Location;
    max_chance:        number;
    encounter_details: EncounterDetail[];
}

export interface EncounterDetail {
    min_level:        number;
    max_level:        number;
    condition_values: unknown[];
    chance:           number;
    method:           Location;
}

// Types for PokéAPI: GET /api/v2/pokemon/{id}/
// Based on https://pokeapi.co/v2/openapi/operations/pokemon_retrieve

/** Reference to another resource: { name, url } */
export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface PokemonAbility {
  is_hidden?: boolean;
  /** 1–3 */
  slot: number;
  ability: NamedAPIResource;
}

export interface PokemonPastAbility {
  generation: NamedAPIResource;
  abilities: Array<Omit<PokemonAbility, "ability"> & { ability: NamedAPIResource | null }>;
}

export interface PokemonGameIndex {
  game_index: number;
  version: NamedAPIResource;
}

export interface PokemonHeldItemVersion {
  rarity: number;
  version: NamedAPIResource;
}

export interface PokemonHeldItem {
  item: NamedAPIResource;
  version_details: PokemonHeldItemVersion[];
}

export interface PokemonMoveVersion {
  level_learned_at: number;
  move_learn_method: NamedAPIResource;
  version_group: NamedAPIResource;
  order?: number | null;
  enhancement_level?: number | null;
}

export interface PokemonMove {
  move: NamedAPIResource;
  version_group_details: PokemonMoveVersion[];
}

export interface PokemonStat {
  /** 1–255 */
  base_stat: number;
  /** 0–255 */
  effort: number;
  stat: NamedAPIResource;
}

export interface PokemonPastStat {
  generation: NamedAPIResource;
  stats: PokemonStat[];
}

export interface PokemonType {
  /** 1–2 */
  slot: number;
  type: NamedAPIResource;
}

export interface PokemonPastType {
  generation: NamedAPIResource;
  types: PokemonType[];
}

export interface PokemonCries {
  latest: string | null;
  legacy: string | null;
}

/** Sprite URL or null when the image doesn't exist */
export type SpriteUrl = string | null;

/** Front/back, default/shiny, male/female sprite set */
export interface FullSpriteSet {
  front_default: SpriteUrl;
  front_shiny: SpriteUrl;
  front_female: SpriteUrl;
  front_shiny_female: SpriteUrl;
  back_default: SpriteUrl;
  back_shiny: SpriteUrl;
  back_female: SpriteUrl;
  back_shiny_female: SpriteUrl;
}

/**
 * Per-game sprite sets under sprites.versions. Keys vary by game and
 * some nest further (e.g. "animated"), so this is kept loose.
 */
export interface VersionSprites {
  [key: string]: SpriteUrl | VersionSprites;
}

export interface OtherSprites {
  dream_world?: {
    front_default: SpriteUrl;
    front_female: SpriteUrl;
  };
  home?: {
    front_default: SpriteUrl;
    front_female: SpriteUrl;
    front_shiny: SpriteUrl;
    front_shiny_female: SpriteUrl;
  };
  showdown?: FullSpriteSet;
  "official-artwork"?: {
    front_default: SpriteUrl;
    front_shiny: SpriteUrl;
  };
}

export interface PokemonSprites extends FullSpriteSet {
  other?: OtherSprites;
  /** e.g. versions["generation-i"]["red-blue"].front_default */
  versions?: Record<string, Record<string, VersionSprites>>;
}

/** Response body of GET /api/v2/pokemon/{id}/ */
export interface Pokemon {
  id: number;
  name: string;
  base_experience?: number | null;
  /** Decimetres */
  height?: number | null;
  /** True for exactly one form per species */
  is_default?: boolean;
  /** -1 to 32767 */
  order?: number | null;
  /** Hectograms */
  weight?: number | null;
  abilities: PokemonAbility[];
  past_abilities: PokemonPastAbility[];
  forms: NamedAPIResource[];
  game_indices: PokemonGameIndex[];
  held_items: PokemonHeldItem[];
  /** URL to the encounters list for this Pokémon */
  location_area_encounters: string;
  moves: PokemonMove[];
  species: NamedAPIResource;
  sprites: PokemonSprites;
  cries: PokemonCries;
  stats: PokemonStat[];
  past_stats: PokemonPastStat[];
  types: PokemonType[];
  past_types: PokemonPastType[];
}