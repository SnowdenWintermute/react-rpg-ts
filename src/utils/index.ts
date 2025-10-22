export function iterateNumericEnum<
  T extends { [name: string]: string | number },
>(enumType: T): T[keyof T][] {
  return Object.values(enumType).filter(
    (value) => !isNaN(Number(value))
  ) as T[keyof T][];
}

export function iterateNumericEnumKeyedRecord<T extends string | number, U>(
  record: Partial<Record<T, U>>
): [T, U][] {
  return Object.entries(record)
    .filter(([key, value]) => value !== undefined)
    .map(([key, value]) => [parseInt(key) as T, value as U]);
}
