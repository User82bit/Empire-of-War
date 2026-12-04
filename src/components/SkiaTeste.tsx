import React from "react";
import { Canvas, Image, useImage } from "@shopify/react-native-skia";
import { TILESET } from "../services/continent/tileset";
import { useTileset } from "../services/continent/useTileset";

const TAMANHO = 40;

export default function SkiaTeste() {
  const imagens = useTileset();
  console.log(imagens?.length);

  const imagem = useImage(TILESET[0]);

  if (!imagem) return null;

  return (
    <Canvas style={{ width: TAMANHO * 4, height: TAMANHO * 2 }}>
      <Image
        image={imagem}
        x={0}
        y={0}
        width={TAMANHO}
        height={TAMANHO}
        fit="fill"
      />
      <Image
        image={imagem}
        x={TAMANHO}
        y={0}
        width={TAMANHO}
        height={TAMANHO}
        fit="fill"
      />
      <Image
        image={imagem}
        x={TAMANHO * 2}
        y={TAMANHO}
        width={TAMANHO}
        height={TAMANHO}
        fit="fill"
      />
    </Canvas>
  );
}
