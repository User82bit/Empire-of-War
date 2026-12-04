import { Skia, SkImage, SkPicture } from "@shopify/react-native-skia";
import { calcularMascara, Mapa } from "./autotile";
import { TERRENOS } from "./lands";

export const CHUNK = 16;

export function criarChunk(
  mapa: Mapa,
  imagens: SkImage[],
  cx: number,
  cy: number,
  tamanho: number,
): SkPicture {
  const lado = CHUNK * tamanho;
  const gravador = Skia.PictureRecorder();
  const canvas = gravador.beginRecording(
    Skia.XYWHRect(cx * lado, cy * lado, lado, lado),
  );
  const tintaCor = Skia.Paint();
  const tintaImg = Skia.Paint();

  const iniX = cx * CHUNK;
  const iniY = cy * CHUNK;
  const fimX = Math.min(iniX + CHUNK, mapa[0].length);
  const fimY = Math.min(iniY + CHUNK, mapa.length);

  for (let y = iniY; y < fimY; y++) {
    for (let x = iniX; x < fimX; x++) {
      const terreno = TERRENOS[mapa[y][x]];
      const destino = Skia.XYWHRect(x * tamanho, y * tamanho, tamanho, tamanho);

      tintaCor.setColor(Skia.Color(terreno.cor));
      canvas.drawRect(destino, tintaCor);

      if (terreno.nome === "grama") {
        const img = imagens[calcularMascara(mapa, x, y)];
        const origem = Skia.XYWHRect(0, 0, img.width(), img.height());
        canvas.drawImageRect(img, origem, destino, tintaImg);
      }
    }
  }

  return gravador.finishRecordingAsPicture();
}
