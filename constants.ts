
import { PlanetData, CelestialBody } from './types';

export const PLANETS: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercurio',
    color: '#9ca3af', // Gray
    moons: 0,
    description: 'El planeta más cercano al Sol.',
    characteristic: 'Superficie con cráteres.',
    type: 'inner',
    orbitSpeed: 4.1,
    distance: 60,
    size: 8,
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#fbbf24', // Amber/Orange
    moons: 0,
    description: 'El planeta más caliente debido a su atmósfera.',
    characteristic: 'Color blanco/naranja por sus nubes.',
    type: 'inner',
    orbitSpeed: 1.6,
    distance: 90,
    size: 12,
  },
  {
    id: 'earth',
    name: 'Tierra',
    color: '#3b82f6', // Blue
    moons: 1,
    description: 'Nuestro hogar, el único con vida conocida.',
    characteristic: 'El "planeta azul".',
    type: 'inner',
    orbitSpeed: 1,
    distance: 130,
    size: 13,
  },
  {
    id: 'mars',
    name: 'Marte',
    color: '#ef4444', // Red
    moons: 2,
    description: 'Conocido como el planeta rojo.',
    characteristic: 'Color marrón rojizo. Satélites: Fobos y Deimos.',
    type: 'inner',
    orbitSpeed: 0.5,
    distance: 170,
    size: 10,
  },
  {
    id: 'jupiter',
    name: 'Júpiter',
    color: '#d97706', // Brownish Orange
    moons: 79,
    description: 'El gigante más grande del sistema.',
    characteristic: 'Gigante gaseoso con bandas y una "Gran Mancha Roja".',
    type: 'outer',
    orbitSpeed: 0.08,
    distance: 240,
    size: 28,
  },
  {
    id: 'saturn',
    name: 'Saturno',
    color: '#fde047', // Yellow
    moons: 82,
    description: 'Famoso por sus espectaculares anillos.',
    characteristic: 'Anillos de hielo y roca.',
    type: 'outer',
    orbitSpeed: 0.03,
    distance: 310,
    size: 24,
    hasRings: true
  },
  {
    id: 'uranus',
    name: 'Urano',
    color: '#2dd4bf', // Turquoise
    moons: 27,
    description: 'Un gigante de hielo inclinado.',
    characteristic: 'Gigante de hielo color turquesa, tiene anillos oscuros.',
    type: 'outer',
    orbitSpeed: 0.01,
    distance: 370,
    size: 18,
  },
  {
    id: 'neptune',
    name: 'Neptuno',
    color: '#1d4ed8', // Dark Blue
    moons: 14,
    description: 'El planeta más lejano y ventoso.',
    characteristic: 'Color azul/verde con grandes tormentas.',
    type: 'outer',
    orbitSpeed: 0.006,
    distance: 420,
    size: 18,
  }
];

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    title: 'Satélites Naturales',
    description: 'Objetos que orbitan alrededor de un planeta. Son compañeros constantes en el espacio.',
    example: 'Ganímedes es el más grande del Sistema Solar.',
    icon: '🌙'
  },
  {
    title: 'Asteroides',
    description: 'Restos rocosos y metálicos (hierro) que no llegaron a formar planetas.',
    example: 'La mayoría está en el cinturón entre Marte y Júpiter.',
    icon: '☄️'
  },
  {
    title: 'Cometas',
    description: '"Bolas de nieve sucias" hechas de hielo, polvo y roca. Desarrollan colas brillantes.',
    example: 'Ejemplo famoso: Cometa Halley.',
    icon: '💫'
  }
];
