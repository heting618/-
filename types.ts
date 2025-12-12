import * as THREE from 'three';

export interface ParticleData {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
}

export enum AnimationPhase {
  Tree = 0,
  Love = 1,
  Name = 2,
}

export const PARTICLE_COUNT = 15000;
export const CANVAS_WIDTH = 2048;
export const CANVAS_HEIGHT = 1024;
