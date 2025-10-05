import type { ApplicationConfig } from "./ApplicationConfig";

export interface WorkerData {
  config: ApplicationConfig;
  crystal: Int32Array;
  initialPosition: number;
  index: number;
}

function create(init: WorkerData): WorkerData {
  return init;
}

export const WorkerData = {
  create,
};
