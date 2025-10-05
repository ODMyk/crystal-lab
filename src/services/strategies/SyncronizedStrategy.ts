import { MovementDirection } from "../../domain";
import type {
  MovementStrategy,
  MoveParams,
} from "../../domain/MovementStrategy";

function move({
  crystal,
  currentPostion,
  movementDirection,
}: MoveParams) {
  if (movementDirection === MovementDirection.None) {
    return;
  }

  const index =
    movementDirection === MovementDirection.Left
      ? currentPostion - 1
      : currentPostion + 1;

  if (index >= 0 && index < crystal.length) {
    Atomics.add(crystal, index, 1);
    Atomics.sub(crystal, currentPostion, 1);
  }
}

export const SyncronizedStrategy: MovementStrategy = {
  move,
};
