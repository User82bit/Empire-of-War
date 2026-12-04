import { createNoise2D } from "simplex-noise";
import { Mapa } from "./autotile";
import { terrenoDoValor } from "./lands";

export function generateTerritory(
  largura: number,
  altura: number,
  escala = 0.15,
): Mapa {
  const ruido = createNoise2D();
  const mapa: Mapa = [];

  for (let y = 0; y < altura; y++) {
    const linha: number[] = [];
    for (let x = 0; x < largura; x++) {
      const valor = ruido(x * escala, y * escala);
      linha.push(terrenoDoValor(valor).id);
    }
    mapa.push(linha);
  }
  return mapa;
}
