import type { MovementDirection } from "./MovementDirection";

export interface MoveParams {
  movementDirection: MovementDirection;
  currentPostion: number;
  crystal: Int32Array;
}

export interface MovementStrategy {
  move(params: MoveParams): void;
}
