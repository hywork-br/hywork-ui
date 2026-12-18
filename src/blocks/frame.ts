import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT, withAlpha } from "./brand";
import { BLOCK_TOKENS } from "./tokens";

/**
 * Peças que os padrões da onda 1 (HCK-895) repetem. Tudo sai de `BLOCK_TOKENS` e das cores do tema;
 * este arquivo só monta os objetos que as props dos elementos do construtor esperam.
 */
const { spacing, radius, background, border, divider, typography, alpha } = BLOCK_TOKENS;

/**
 * Canto de card e moldura (HCK-889, US-10): no padrão (8) segue o tema, que os fronts escrevem em `--hw-shape-radius`;
 * valor personalizado fica em px. Sem a variável, vale 8px.
 */
export const cardRadius = (value: number): string => (value === radius.card ? `var(--hw-shape-radius, ${radius.card}px)` : `${value}px`);

export const sides = (value: number) => ({ top: value, right: value, bottom: value, left: value });
export const corners = (value: number) => ({ topLeft: value, topRight: value, bottomRight: value, bottomLeft: value });

/** Espaço interno do elemento com fundo ou card, e o dos sem fundo e das estruturas. */
export const FRAMED = sides(spacing.framedPadding);
export const FLUSH = sides(spacing.structurePadding);
export const MARGIN = { top: spacing.margin.top, right: spacing.margin.side, bottom: spacing.margin.bottom, left: spacing.margin.side };

/**
 * Elemento sem linha de borda, só o arredondamento (PO, 17/12/2026, comentário 68376). A largura é 0 aqui
 * A cor é a dos divisores, mas com largura 0 ela não aparece.
 */
export const elementBorder = (cornerRadius: number = radius.card) => ({
  width: border.width,
  style: "solid",
  color: divider.color,
  radius: corners(cornerRadius),
});

/** O controle de fundo do painel com cor sólida; o degradê, se a pessoa o escolher, vai da cor ao tom do tema. */
export const solidBackground = (color: string, tint = withAlpha(THEME_PRIMARY, alpha.badge), overlay: { enabled: boolean; opacity: number } = { enabled: false, opacity: 0 }) => ({
  type: "color",
  color,
  image: { url: "", size: "cover", position: "center", repeat: "no-repeat" },
  gradient: { type: "linear", angle: 90, colors: [{ color, position: 0 }, { color: tint, position: 100 }] },
  // Película preta sobre imagem de fundo: escurece, não é cor de tema.
  overlay: { ...overlay, color: "#000000" },
});

/**
 * Os dois carrosséis de gente (Novos Contratados e Tempo de Casa) têm o mesmo padrão. Sem valor aqui, de propósito:
 * a faixa colorida (`cardBackgroundColor`) e o confete só aparecem no card vertical quando alguém os escolheu.
 */
export const peopleCarouselProps = () => ({
  headerSize: typography.title.fontSize,
  headerColor: THEME_TEXT,
  textColor: THEME_TEXT,
  backgroundColor: background.structure,
  padding: FLUSH,
  margin: MARGIN,
  showArrows: true,
  showDots: true,
  cardWidth: 240,
  cardSpacing: spacing.itemGap,
  avatarSize: 108,
  cardSurfaceColor: background.card,
  cardBorder: elementBorder(),
  // O componente tira 2px de `nameSize` nos cards vertical e de lista, e de `fontSize` na data e na descrição.
  nameSize: typography.itemTitle.fontSize + 2,
  fontSize: typography.body.fontSize,
  accentColor: THEME_PRIMARY,
  dateColor: THEME_PRIMARY,
  buttonColor: THEME_PRIMARY,
  buttonTextColor: BRAND_FOREGROUND,
});

/** Texto de apoio (datas, legendas, rótulos): a cor do texto do tema, mais clara. */
export const MUTED_TEXT = withAlpha(THEME_TEXT, alpha.muted);
/** Fundo de selo, destaque e passar do mouse: a cor principal a 10%. */
export const SOFT_PRIMARY = withAlpha(THEME_PRIMARY, alpha.badge);

/** O fundo branco com degradê que os componentes gravavam antes da base (só para o `legacy`). */
export const oldWhiteBackground = (angle: number, end: string, opacity = 0.5) => ({
  type: "color",
  color: "#ffffff",
  image: { url: "", size: "cover", position: "center", repeat: "no-repeat" },
  gradient: { type: "linear", angle, colors: [{ color: "#ffffff", position: 0 }, { color: end, position: 100 }] },
  overlay: { enabled: false, color: "#000000", opacity },
});
