export type Terreno = {
  id: number;
  nome: string;
  ate: number;
  cor: string;
  agua: boolean;
};

export const TERRENOS: Terreno[] = [
  { id: 0, nome: "aguaProfunda", ate: -0.5, cor: "#0b1f4d", agua: true },
  { id: 1, nome: "agua", ate: 0, cor: "#3b82f6", agua: true },
  { id: 2, nome: "areia", ate: 0.1, cor: "#e8d28a", agua: false },
  { id: 3, nome: "grama", ate: 0.3, cor: "#22c55e", agua: false },
  { id: 4, nome: "floresta", ate: 0.6, cor: "#15803d", agua: false },
  { id: 5, nome: "montanha", ate: 0.85, cor: "#78716c", agua: false },
  { id: 6, nome: "neve", ate: 1.01, cor: "#f8fafc", agua: false },
];

export function terrenoDoValor(valor: number): Terreno {
  return TERRENOS.find((t) => valor < t.ate) ?? TERRENOS[TERRENOS.length - 1];
}
