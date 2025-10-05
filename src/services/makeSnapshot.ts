export function makeSnapshot(crystal: Int32Array) {
  return `[ ${crystal.join(" | ")} ]`;
}
