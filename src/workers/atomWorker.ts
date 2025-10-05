import {
  parentPort,
  workerData,
} from "node:worker_threads";

import { MovementDirection } from "../domain";
import { Signal } from "../domain/Signal";
import { Random } from "../services/Random";
import { getStrategy } from "../services/strategies";

if (parentPort === undefined || parentPort === null) {
  process.exit(1);
}

const { config, crystal, initialPosition, index } =
  workerData;

let alive = true;
let position = initialPosition;

parentPort.on("message", (message) => {
  if (message === Signal.Kill) {
    alive = false;
  }
});

const strategy = getStrategy(config.scenario);
const random = Random.create(config.seed + index);

(async () => {
  while (alive) {
    let nextDirection = MovementDirection.None;
    const randomNumber = random.next();

    if (randomNumber <= config.threshold && position > 0) {
      nextDirection = MovementDirection.Left;
    } else if (
      randomNumber > config.threshold &&
      position < config.crystalLength - 1
    ) {
      nextDirection = MovementDirection.Right;
    }

    strategy.move({
      movementDirection: nextDirection,
      currentPostion: position,
      crystal,
    });

    position +=
      nextDirection === MovementDirection.Left
        ? -1
        : nextDirection === MovementDirection.Right
          ? 1
          : 0;
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  parentPort.postMessage(Signal.Kill);
})();
