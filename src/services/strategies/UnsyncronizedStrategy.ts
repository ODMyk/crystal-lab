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
    crystal[currentPostion] = crystal[currentPostion] - 1;
    crystal[index] = crystal[index] + 1;
  }
}

export const UnsyncronizedStrategy: MovementStrategy = {
  move,
};
