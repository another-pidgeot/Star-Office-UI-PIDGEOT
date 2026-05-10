// LAYOUT constants - extracted from frontend/layout.js
// All coordinates, depth, and asset paths unified here

export const LAYOUT = {
  game: {
    width: 1280,
    height: 720,
  },

  // === Areas (agent destinations by state) ===
  areas: {
    door:       { x: 640, y: 550 },
    writing:    { x: 320, y: 360 },
    researching: { x: 320, y: 360 },
    error:      { x: 1066, y: 180 },
    breakroom:  { x: 640, y: 360 },
  },

  // === Furniture & decorations ===
  furniture: {
    sofa: {
      x: 670,
      y: 144,
      origin: { x: 0, y: 0 },
      depth: 10,
    },
    desk: {
      x: 218,
      y: 417,
      origin: { x: 0.5, y: 0.5 },
      depth: 1000,
    },
    flower: {
      x: 310,
      y: 390,
      origin: { x: 0.5, y: 0.5 },
      depth: 1100,
      scale: 0.8,
    },
    starWorking: {
      x: 217,
      y: 333,
      origin: { x: 0.5, y: 0.5 },
      depth: 900,
      scale: 1.32,
    },
    plants: [
      { x: 565, y: 178, depth: 5 },
      { x: 230, y: 185, depth: 5 },
      { x: 977, y: 496, depth: 5 },
    ],
    poster: {
      x: 252,
      y: 66,
      depth: 4,
    },
    coffeeMachine: {
      x: 659,
      y: 397,
      origin: { x: 0.5, y: 0.5 },
      depth: 99,
    },
    serverroom: {
      x: 1090,
      y: 450,
      origin: { x: 0.5, y: 0.5 },
      depth: 80,
    },
    errorBug: {
      x: 500,
      y: 260,
      origin: { x: 0.5, y: 0.5 },
      depth: 850,
      scale: 1.2,
      pingPong: { leftX: 280, rightX: 780, speed: 0.5 },
    },
    syncAnim: {
      x: 640,
      y: 360,
      origin: { x: 0.5, y: 0.5 },
      depth: 950,
    },
    cat: {
      x: 1066,
      y: 570,
      origin: { x: 0.5, y: 0.5 },
      depth: 600,
    },
  },

  // === Plaque ===
  plaque: {
    x: 640,
    y: 30,
    width: 440,
    height: 36,
  },

  // === Total asset count (for loading progress) ===
  totalAssets: 15,
} as const

export type Layout = typeof LAYOUT