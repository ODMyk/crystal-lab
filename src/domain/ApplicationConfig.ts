import type { BaseConfig } from "./BaseConfig";
import type { Scenario } from "./Scenario";

export interface ApplicationConfig extends BaseConfig {
  seed: number;
  scenario: Scenario;
}

function create(
  init: ApplicationConfig
): ApplicationConfig {
  return {
    ...init,
  };
}

export const ApplicationConfig = {
  create,
};
