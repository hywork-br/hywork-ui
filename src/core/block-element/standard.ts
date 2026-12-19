import { blockStandards } from "../../blocks/index";

/** As props do padrão de um elemento (o que ele traz ao ser arrastado), para stories e testes. */
export const standardProps = (name: string) => {
  const found = blockStandards.find(({ names }) => names.includes(name));
  if (!found) throw new Error(`Sem padrão para ${name}`);
  return found.props as any; // eslint-disable-line @typescript-eslint/no-explicit-any
};
