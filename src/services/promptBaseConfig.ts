import { group, text } from "@clack/prompts";

import { DEFAULT_CONFIG, type BaseConfig } from "../domain";

import { TextValidation } from "./TextValidation";
import { wrapToNumber } from "./wrapToNumber";

export function promptBaseConfig(): Promise<BaseConfig> {
  return group({
    crystalLength: wrapToNumber(() =>
      text({
        message: "Crystal length",
        initialValue:
          DEFAULT_CONFIG.crystalLength.toString(),
        placeholder:
          DEFAULT_CONFIG.crystalLength.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    atomsCount: wrapToNumber(() =>
      text({
        message: "Atoms count",
        initialValue: DEFAULT_CONFIG.atomsCount.toString(),
        placeholder: DEFAULT_CONFIG.atomsCount.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    threshold: wrapToNumber(() =>
      text({
        message: "Threshold",
        initialValue: DEFAULT_CONFIG.threshold.toString(),
        placeholder: DEFAULT_CONFIG.threshold.toString(),
        validate: TextValidation.validatePositiveReal,
      })
    ),

    durationSeconds: wrapToNumber(() =>
      text({
        message: "Duration (seconds)",
        initialValue:
          DEFAULT_CONFIG.durationSeconds.toString(),
        placeholder:
          DEFAULT_CONFIG.durationSeconds.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    snapshotIntervalSeconds: wrapToNumber(() =>
      text({
        message: "Snapshot interval (seconds)",
        initialValue:
          DEFAULT_CONFIG.snapshotIntervalSeconds.toString(),
        placeholder:
          DEFAULT_CONFIG.snapshotIntervalSeconds.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),
  });
}
