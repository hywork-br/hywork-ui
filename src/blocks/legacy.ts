type Data = Record<string, unknown>;
const isRecord = (value: unknown): value is Data => typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Soma ao `legacy` de um bloco os valores do padrão que está saindo (o objeto inteiro e cada campo),
 * para a página já gravada com eles passar a seguir o padrão novo.
 */
export const withHistory = (
  previous: Data,
  legacy: Readonly<Record<string, readonly unknown[]>>,
): Record<string, readonly unknown[]> => {
  const result: Record<string, unknown[]> = Object.fromEntries(Object.entries(legacy).map(([k, v]) => [k, [...v]]));
  const add = (path: string, value: unknown) => {
    const list = (result[path] ??= []);
    if (!list.some((old) => JSON.stringify(old) === JSON.stringify(value))) list.push(value);
    if (isRecord(value)) for (const [key, inner] of Object.entries(value)) add(`${path}.${key}`, inner);
  };
  for (const [key, value] of Object.entries(previous)) add(key, value);
  return result;
};
