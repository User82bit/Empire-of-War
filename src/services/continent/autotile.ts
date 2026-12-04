// 0 = água, 1 = terra
export type Mapa = number[][];
import { TERRENOS } from "./lands";

function ehAgua(mapa: Mapa, x: number, y: number): boolean {
  if (y < 0 || y >= mapa.length || x < 0 || x >= mapa[0].length) {
    return true;
  }
  return TERRENOS[mapa[y][x]].agua;
}

export function calcularMascara(mapa: Mapa, x: number, y: number): number {
  let mascara = 0;
  if (ehAgua(mapa, x, y - 1)) mascara += 1; // cima
  if (ehAgua(mapa, x + 1, y)) mascara += 2; // direita
  if (ehAgua(mapa, x, y + 1)) mascara += 4; // baixo
  if (ehAgua(mapa, x - 1, y)) mascara += 8; // esquerda
  return mascara;
}
