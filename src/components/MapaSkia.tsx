import { useEffect, useMemo, useState, type ReactElement } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import { useDerivedValue } from "react-native-reanimated";
import {
  Canvas,
  Group,
  Picture,
  type SkPicture,
} from "@shopify/react-native-skia";
import { GestureDetector } from "react-native-gesture-handler";
import { useCameraGesto } from "../services/camera/useCameraGesto";
import { useTileset } from "../services/continent/useTileset";
import { CHUNK, criarChunk } from "../services/continent/chunks";

type Props = { mapa: number[][] };

const TAMANHO = 5;
const PASSO = 4;
const MARGEM = 16;
const ESCALA_MIN = 0.5;
const ESCALA_MAX = 4;

export default function MapaSkia({ mapa }: Props) {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const larguraVisivel = Math.ceil(
    viewport.width / (TAMANHO * ESCALA_MIN),
  );
  const alturaVisivel = Math.ceil(
    viewport.height / (TAMANHO * ESCALA_MIN),
  );
  const imagens = useTileset();
  const [cacheState, setCacheState] = useState(() => ({
    mapa,
    imagens,
    figuras: new Map<string, SkPicture>(),
  }));
  const cache = useMemo(
    () =>
      cacheState.mapa === mapa && cacheState.imagens === imagens
        ? cacheState.figuras
        : new Map<string, SkPicture>(),
    [cacheState, imagens, mapa],
  );
  const { bloco, gesto, camX, camY, escala } = useCameraGesto({
    mapa,
    tamanho: TAMANHO,
    larguraTela: viewport.width,
    alturaTela: viewport.height,
    passo: PASSO,
    escalaMin: ESCALA_MIN,
    escalaMax: ESCALA_MAX,
  });

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setViewport((current) =>
      current.width === width && current.height === height
        ? current
        : { width, height },
    );
  };

  const transform = useDerivedValue(() => [
    { translateX: -camX.value },
    { translateY: -camY.value },
    { scale: escala.value },
  ]);

  const iniX = Math.max(0, bloco.x * PASSO - MARGEM);
  const iniY = Math.max(0, bloco.y * PASSO - MARGEM);
  const fimX = Math.min(
    mapa[0]?.length ?? 0,
    bloco.x * PASSO + larguraVisivel + PASSO + MARGEM,
  );
  const fimY = Math.min(
    mapa.length,
    bloco.y * PASSO + alturaVisivel + PASSO + MARGEM,
  );

  const chunks = useMemo(() => {
    const elementos: ReactElement[] = [];
    const novos: [string, SkPicture][] = [];

    if (imagens && fimX > iniX && fimY > iniY) {
      for (
        let cy = Math.floor(iniY / CHUNK);
        cy <= Math.floor((fimY - 1) / CHUNK);
        cy++
      ) {
        for (
          let cx = Math.floor(iniX / CHUNK);
          cx <= Math.floor((fimX - 1) / CHUNK);
          cx++
        ) {
          const chave = `${cx},${cy}`;
          let figura = cache.get(chave);
          if (!figura) {
            figura = criarChunk(mapa, imagens, cx, cy, TAMANHO);
            novos.push([chave, figura]);
          }
          elementos.push(<Picture key={chave} picture={figura} />);
        }
      }
    }

    return { elementos, novos };
  }, [cache, fimX, fimY, imagens, iniX, iniY, mapa]);

  useEffect(() => {
    if (chunks.novos.length === 0) return;

    // Keep newly recorded pictures for reuse as the camera moves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCacheState((atual) => {
      const mesmaOrigem = atual.mapa === mapa && atual.imagens === imagens;
      const proximo = mesmaOrigem
        ? new Map(atual.figuras)
        : new Map<string, SkPicture>();
      for (const [chave, figura] of chunks.novos) {
        if (!proximo.has(chave)) {
          proximo.set(chave, figura);
        }
      }
      return { mapa, imagens, figuras: proximo };
    });
  }, [chunks.novos, imagens, mapa]);

  if (!imagens || viewport.width === 0 || viewport.height === 0) {
    return <View style={{ flex: 1 }} onLayout={onLayout} />;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <GestureDetector gesture={gesto}>
        <View
          style={{
            width: viewport.width,
            height: viewport.height,
            overflow: "hidden",
          }}
        >
          <Canvas
            style={{
              width: viewport.width,
              height: viewport.height,
              backgroundColor: "#3b82f6",
            }}
          >
            <Group transform={transform}>{chunks.elementos}</Group>
          </Canvas>
        </View>
      </GestureDetector>
    </View>
  );
}
