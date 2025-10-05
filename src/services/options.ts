export function createOptionsFromObject<T>(
  source: Record<string, T>
) {
  return Object.values(source).map((value) => ({
    label: String(value),
    value,
  }));
}
