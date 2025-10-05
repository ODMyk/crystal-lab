export interface BaseConfig {
  crystalLength: number;
  atomsCount: number;
  threshold: number;
  durationSeconds: number;
  snapshotIntervalSeconds: number;
}

function create(init: BaseConfig): BaseConfig {
  return {
    ...init,
  };
}

export const BaseConfig = {
  create,
};

export const DEFAULT_CONFIG = BaseConfig.create({
  crystalLength: 10,
  atomsCount: 4,
  threshold: 0.5,
  durationSeconds: 10,
  snapshotIntervalSeconds: 1,
});
