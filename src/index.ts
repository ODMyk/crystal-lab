import path from "path";
import { fileURLToPath } from "url";
import { Worker } from "worker_threads";

import {
  intro,
  isCancel,
  log,
  outro,
  select,
  spinner,
  text,
} from "@clack/prompts";

import {
  ApplicationConfig,
  DEFAULT_CONFIG,
  Scenario,
} from "./domain";
import { Signal } from "./domain/Signal";
import { WorkerData } from "./domain/WorkerData";
import { askYesNo } from "./services/askYesNo";
import { interrupt } from "./services/interrupt";
import { makeSnapshot } from "./services/makeSnapshot";
import { createOptionsFromObject } from "./services/options";
import { promptBaseConfig } from "./services/promptBaseConfig";
import { TextValidation } from "./services/TextValidation";
import { wrapToNumber } from "./services/wrapToNumber";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workerPath = path.join(
  __dirname,
  "workers",
  "atomWorker.cjs"
);

const scenarioOptions = createOptionsFromObject(Scenario);
let baseConfig = DEFAULT_CONFIG;
const workers: Worker[] = [];
const workerPromises: Promise<void>[] = [];

try {
  intro("Crystal Modeling");

  const rewriteConfig = await askYesNo(
    "Rewrite default config ?"
  );

  if (rewriteConfig) {
    baseConfig = await promptBaseConfig();
  }

  const seed = await wrapToNumber(() =>
    text({
      message: "Seed",
      placeholder: "Leave empty for random seed",
      defaultValue: Math.floor(
        Math.random() * Number.MAX_SAFE_INTEGER
      ).toString(),
      validate: TextValidation.validateInteger,
    })
  )();

  if (isCancel(seed)) {
    interrupt();
  }

  const scenario = await select({
    message: "Select mode",
    options: scenarioOptions,
  });

  if (isCancel(scenario)) {
    interrupt();
  }

  const config = ApplicationConfig.create({
    ...baseConfig,
    scenario,
    seed,
  });

  const sharedBuffer = new SharedArrayBuffer(
    config.crystalLength * Int32Array.BYTES_PER_ELEMENT
  );
  const crystal = new Int32Array(sharedBuffer);
  crystal[0] = config.atomsCount;

  log.info(`Initial State\n${makeSnapshot(crystal)}`);

  for (let i = 0; i < config.atomsCount; i++) {
    const worker = new Worker(workerPath, {
      workerData: WorkerData.create({
        config,
        crystal: new Int32Array(sharedBuffer),
        initialPosition: 0,
        index: i,
      }),
    });

    workers.push(worker);

    workerPromises.push(
      new Promise((resolve) => {
        worker.on("message", (message) => {
          if (message === Signal.Kill) {
            worker.terminate();
            resolve();
          }
        });
      })
    );
  }

  const snapshotsCount = Math.floor(
    config.durationSeconds / config.snapshotIntervalSeconds
  );

  for (let i = 1; i <= snapshotsCount; i++) {
    await new Promise((resolve) =>
      setTimeout(
        resolve,
        config.snapshotIntervalSeconds * 1000
      )
    );

    log.info(
      `Snapshot ${i}/${snapshotsCount}\n${makeSnapshot(crystal)}`
    );
  }

  const loader = spinner();
  loader.start("Stopping all threads...");

  workers.forEach((worker) => {
    worker.postMessage(Signal.Kill);
  });

  await Promise.all(workerPromises);

  loader.stop("All threads are stopped");

  log.info(`Final State\n${makeSnapshot(crystal)}`);
  const finalSum = crystal.reduce((a, b) => a + b, 0);

  if (finalSum !== config.atomsCount) {
    log.error(
      `Final sum is ${finalSum} instead of ${config.atomsCount}`
    );
  } else {
    log.success(`Final sum is correct (${finalSum})`);
  }

  outro("Program finished");
} catch {
  outro("Program interrupted by user");
}
