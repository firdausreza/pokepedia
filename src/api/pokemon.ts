import type { Pokemon, PokemonListResponse, PokemonSpecies } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export class PokemonAPI {
  static async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
    }
    return response.json();
  }

  static async getPokemon(identifier: string | number): Promise<Pokemon> {
    const response = await fetch(`${BASE_URL}/pokemon/${identifier}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }
    return response.json();
  }

  static async getPokemonSpecies(identifier: string | number): Promise<PokemonSpecies> {
    const response = await fetch(`${BASE_URL}/pokemon-species/${identifier}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon species: ${response.statusText}`);
    }
    return response.json();
  }

  static async searchPokemon(query: string): Promise<Pokemon | null> {
    try {
      return await this.getPokemon(query.toLowerCase());
    } catch {
      return null;
    }
  }

  static getPokemonImageUrl(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }

  static extractIdFromUrl(url: string): number {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? parseInt(matches[1], 10) : 0;
  }

  static formatPokemonName(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  static formatPokemonId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  static getTypeColor(type: string): string {
    const colors: Record<string, string> = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return colors[type] || '#68A090';
  }
}