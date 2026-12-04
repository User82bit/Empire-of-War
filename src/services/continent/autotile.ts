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

  // Direções cardeais
  if (ehAgua(mapa, x, y - 1)) mascara |= 1; // cima
  if (ehAgua(mapa, x + 1, y)) mascara |= 2; // direita
  if (ehAgua(mapa, x, y + 1)) mascara |= 4; // baixo
  if (ehAgua(mapa, x - 1, y)) mascara |= 8; // esquerda

  // Diagonais
  if (ehAgua(mapa, x + 1, y - 1)) mascara |= 16; // superior direita
  if (ehAgua(mapa, x + 1, y + 1)) mascara |= 32; // inferior direita
  if (ehAgua(mapa, x - 1, y + 1)) mascara |= 64; // inferior esquerda
  if (ehAgua(mapa, x - 1, y - 1)) mascara |= 128; // superior esquerda

  // Uma diagonal só importa quando os dois lados
  // adjacentes também são água.

  if ((mascara & 3) !== 3) mascara &= ~16;
  if ((mascara & 6) !== 6) mascara &= ~32;
  if ((mascara & 12) !== 12) mascara &= ~64;
  if ((mascara & 9) !== 9) mascara &= ~128;

  return mascara;
}
