
export type PlanetId = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';

export interface PlanetData {
  id: PlanetId;
  name: string;
  color: string;
  moons: number;
  description: string;
  characteristic: string;
  type: 'inner' | 'outer';
  orbitSpeed: number; // relative speed
  distance: number; // relative distance from sun
  size: number; // relative size
  hasRings?: boolean;
}

export interface CelestialBody {
  title: string;
  description: string;
  example: string;
  icon: string;
}

export enum Screen {
  EXPLORE = 'explore',
  PLANETS = 'planets',
  THEORY = 'theory',
  GAMES = 'games'
}
