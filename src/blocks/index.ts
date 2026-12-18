import { blockStandards, type BlockStandard } from "./standards";

export { blockStandards, type BlockStandard };
export {
  BRAND_COLOR, BRAND_FOREGROUND, THEME_BACKGROUND, THEME_COLORS, THEME_PRIMARY, THEME_SECONDARY, THEME_TEXT, themeColorKeyOf, withAlpha,
} from "./brand";
export type { ThemeColorKey } from "./brand";
export { BLOCK_TOKENS, weightName } from "./tokens";
export { TEXT_STYLE_KEYS, textStyleClassName } from "./text-style";
export type { TextStyleKey } from "./text-style";

/**
 * Padrão do design system embaixo, escolha do administrador por cima (HCK-137).
 *
 * O Craft.js grava na página também os valores padrão que ninguém escolheu. Por
 * isso, num bloco ainda não marcado, valor igual a um padrão antigo conta como
 * "não escolhido". O bloco marcado (`custom.standard`) só guarda escolhas, e
 * nele todo valor gravado vale, mesmo igual a um padrão antigo.
 */
const MARK = "standard";

type Data = Record<string, unknown>;

const isRecord = (value: unknown): value is Data =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Igualdade por conteúdo, sem depender da ordem das chaves (o JSONB do banco as reordena). */
const same = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => same(item, b[index]));
  }
  if (!isRecord(a) || !isRecord(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => key in b && same(a[key], b[key]));
};

const merge = (standard: Data, chosen: Data): Data => {
  const result: Data = { ...standard };
  for (const [key, value] of Object.entries(chosen)) {
    if (value === undefined) continue;
    const base = standard[key];
    result[key] = isRecord(base) && isRecord(value) ? merge(base, value) : value;
  }
  return result;
};

const dropLegacy = (props: Data, legacy: BlockStandard["legacy"], path = ""): Data =>
  Object.fromEntries(
    Object.entries(props).flatMap(([key, value]) => {
      const here = path + key;
      if (legacy[here]?.some((old) => same(old, value))) return [];
      return [[key, isRecord(value) ? dropLegacy(value, legacy, `${here}.`) : value]];
    }),
  );

/** As escolhas do bloco ainda não marcado: sem o que era padrão, salvo a cor que faz par com uma escolhida. */
const choicesOf = (saved: Data, { legacy, pairs = [] }: BlockStandard): Data => {
  const chosen = dropLegacy(saved, legacy);
  const kept: Data = {};
  for (const [a, b] of pairs) {
    if (a in chosen === b in chosen) continue;
    const other = a in chosen ? b : a;
    kept[other] = saved[other] ?? legacy[other]?.[0];
  }
  return { ...chosen, ...kept };
};

const standardOf = (node: Data, standards: readonly BlockStandard[]): BlockStandard | undefined => {
  const name = isRecord(node.type) ? node.type.resolvedName : node.type;
  return typeof name === "string" ? standards.find(({ names }) => names.includes(name)) : undefined;
};

const isMarked = (node: Data): boolean => isRecord(node.custom) && node.custom[MARK] === true;

const mapBlocks = <T>(
  content: T,
  standards: readonly BlockStandard[],
  change: (node: Data, standard: BlockStandard) => Data,
): T => {
  if (!isRecord(content)) return content;
  let changed = false;
  const entries = Object.entries(content).map(([id, node]) => {
    const standard = isRecord(node) ? standardOf(node, standards) : undefined;
    if (!standard) return [id, node];
    changed = true;
    return [id, change(node as Data, standard)];
  });
  return changed ? (Object.fromEntries(entries) as T) : content;
};

/** Ao abrir ou desenhar a página: devolve cada bloco com o padrão completo e as escolhas por cima. */
export const resolveBlocks = <T>(content: T, standards = blockStandards): T =>
  mapBlocks(content, standards, (node, standard) => {
    const saved = isRecord(node.props) ? node.props : {};
    return {
      ...node,
      props: merge(standard.props, isMarked(node) ? saved : choicesOf(saved, standard)),
      custom: { ...(isRecord(node.custom) ? node.custom : {}), [MARK]: true },
    };
  });

/**
 * Ao gravar a página: tira de cada bloco marcado o que é igual ao padrão, para ele
 * acompanhar o padrão quando este mudar.
 *
 * shortcut: compara a prop inteira, então quem muda só a cor da borda grava também a
 * espessura e o raio. Assim nenhum leitor recebe objeto pela metade. Desça ao campo
 * quando um padrão de objeto mudar e isso incomodar.
 */
export const packBlocks = <T>(content: T, standards = blockStandards): T =>
  mapBlocks(content, standards, (node, { props }) =>
    isMarked(node) && isRecord(node.props)
      ? {
          ...node,
          props: Object.fromEntries(
            Object.entries(node.props).filter(([key, value]) => !(key in props && same(props[key], value))),
          ),
        }
      : node,
  );

/** O que o editor soma ao `craft` de um bloco, para o bloco novo nascer no padrão e marcado. */
export const blockCraftDefaults = (name: string, standards = blockStandards) => {
  const standard = standards.find(({ names }) => names.includes(name));
  return standard && { props: standard.props, custom: { [MARK]: true } };
};

/**
 * O bloco tem algum destes campos (`"padding"`, `"border.color"`) diferente do padrão? Alimenta o ponto de
 * "valor alterado" e o "Restaurar padrão" do painel. Campo ausente conta como padrão; bloco sem padrão, não.
 */
export const isCustomized = (name: string, props: Data, propNames: readonly string[], standards = blockStandards): boolean => {
  const standard = standards.find(({ names }) => names.includes(name));
  if (!standard) return false;
  const at = (source: unknown, path: string): unknown =>
    path.split(".").reduce<unknown>((node, key) => (isRecord(node) ? node[key] : undefined), source);
  return propNames.some((path) => {
    const value = at(props, path);
    return value !== undefined && !same(at(standard.props, path), value);
  });
};
