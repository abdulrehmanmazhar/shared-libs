// utils/detectChanges.ts
export function detectChanges<T extends object>(
  prevState: T,
  nextState: T,
  keys: (keyof T)[],
): boolean {
  for (const key of keys) {
    // Shallow comparison is often enough for primitive or simple fields.
    const prevValue = prevState[key];
    const nextValue = nextState[key];

    // Handle arrays/objects safely using JSON.stringify for simplicity.
    if (typeof prevValue === "object" || typeof nextValue === "object") {
      if (JSON.stringify(prevValue) !== JSON.stringify(nextValue)) return true;
    } else if (prevValue !== nextValue) {
      return true;
    }
  }
  return false;
}
