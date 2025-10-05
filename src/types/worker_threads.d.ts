import type { WorkerData } from "../domain/WorkerData";

declare module "node:worker_threads" {
  export const workerData: WorkerData;
}
