/**
 * Every dimension of the 3D lift, in metres.
 * x = across the doors, y = up, z = towards the landing.
 * The car is an 8-person, 630 kg car: 1100 x 1400 mm inside.
 */
export const FLOORS = [0, 2.9, 5.8];
export const FLOOR_NAMES = ["G", "1", "2"];
export const TRAVEL = FLOORS[FLOORS.length - 1];

export const PIT = -1.25;
/** Centre height of the concrete ring beams. Rail brackets are bolted to these. */
export const BEAM_H = 0.22;
export const RING_BEAMS = [-1.14, -0.11, 1.35, 2.79, 4.25, 5.69, 7.15, 8.91];
/** Top of the shaft walls: the machine beams stand on this. */
export const SHAFT_TOP = RING_BEAMS[7] + BEAM_H / 2;
export const WALL = { x: 0.9, back: -1.1, front: 0.86, t: 0.2 };

export const RAIL_X = 0.862;
export const RAIL_DEPTH = 0.085;
export const RAIL_FROM = -1.235;
export const RAIL_PIECES = 3;
export const RAIL_PIECE = (SHAFT_TOP - 0.1 - RAIL_FROM) / RAIL_PIECES;

export const CWT_Z = -0.92;
export const CWT_RAIL_X = 0.6;
/** Bottom of the counterweight when the car is at the top floor. */
export const CWT_BASE = -0.72;
export const CWT_HITCH = 2.22;
export const CWT_BLOCKS = 11;

export const CAR_HITCH = 2.83;

export const SHEAVE = { y: 9.55, z: -0.26, r: 0.26 };
export const DIVERTER = { y: 9.02, z: -0.72, r: 0.2 };
export const ROPES = 5;
export const ROPE_PITCH = 0.034;
export const ROPE_R = 0.0075;

export const GOVERNOR = { x: 0.8, y: 9.3, z: 0.36, r: 0.11 };
export const TENSION_Y = -0.9;

export const CABLE = { x: 0.8, z: -0.36, r: 0.225, junction: 4.2, carDrop: -0.12 };
