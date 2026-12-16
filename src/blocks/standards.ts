/** O padrão visual de um bloco do construtor de páginas. */
export interface BlockStandard {
  /** Todos os `resolvedName` com que o bloco aparece no conteúdo das páginas. */
  names: readonly string[];
  /** Props visuais do padrão atual. Só o que está aqui é tratado; texto, link e dado ficam de fora. */
  props: Readonly<Record<string, unknown>>;
  /**
   * Valores que já foram padrão antes de o bloco entrar nesta lista, por caminho
   * (`"borderRadius"`, `"border.radius.topLeft"`). Não mudam depois da entrada.
   */
  legacy: Readonly<Record<string, readonly unknown[]>>;
}

/**
 * Blocos que já seguem o design system. Bloco fora da lista passa intacto nas
 * funções de `index.ts`. Antes de incluir um, suba esta versão no portal: ele
 * precisa saber ler a página antes de o editor gravá-la no formato novo.
 */
export const blockStandards: readonly BlockStandard[] = [];
