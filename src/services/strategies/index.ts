import type { MovementStrategy } from "../../domain";
import { Scenario } from "../../domain";

import { SyncronizedStrategy } from "./SyncronizedStrategy";
import { UnsyncronizedStrategy } from "./UnsyncronizedStrategy";

const SCENARIO_STRATEGIES: Record<
  Scenario,
  MovementStrategy
> = {
  [Scenario.Synchronized]: SyncronizedStrategy,
  [Scenario.Unsynchronized]: UnsyncronizedStrategy,
};

export function getStrategy(
  scenario: Scenario
): MovementStrategy {
  return SCENARIO_STRATEGIES[scenario];
}
