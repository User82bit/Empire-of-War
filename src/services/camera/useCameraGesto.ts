/* eslint-disable react-hooks/immutability -- Reanimated gesture worklets update shared values. */
import { useMemo, useState } from "react";
import { Gesture } from "react-native-gesture-handler";
import {
  runOnJS,
  useAnimatedReaction,
  useSharedValue,
} from "react-native-reanimated";

type Opcoes = {
  mapa: number[][];
  tamanho: number;
  larguraTela: number;
  alturaTela: number;
  passo: number;
  escalaMin: number;
  escalaMax: number;
};

export function useCameraGesto({
  mapa,
  tamanho,
  larguraTela,
  alturaTela,
  passo,
  escalaMin,
  escalaMax,
}: Opcoes) {
  const [bloco, setBloco] = useState({ x: 0, y: 0 });

  const camX = useSharedValue(0);
  const camY = useSharedValue(0);
  const escala = useSharedValue(1);
  const inicioX = useSharedValue(0);
  const inicioY = useSharedValue(0);
  const escalaInicio = useSharedValue(1);
  const pontoX = useSharedValue(0);
  const pontoY = useSharedValue(0);

  const mapaLargura = (mapa[0]?.length ?? 0) * tamanho;
  const mapaAltura = mapa.length * tamanho;
  const escalaMinima = Math.min(escalaMin, escalaMax);
  const escalaMaxima = Math.max(escalaMin, escalaMax);

  const gesto = useMemo(() => {
    const arrastar = Gesture.Pan()
      .maxPointers(1)
      .onStart(() => {
        inicioX.value = camX.value;
        inicioY.value = camY.value;
      })
      .onUpdate((e) => {
        const maxX = Math.max(0, mapaLargura - larguraTela / escala.value);
        const maxY = Math.max(0, mapaAltura - alturaTela / escala.value);
        camX.value = Math.max(
          0,
          Math.min(maxX, inicioX.value - e.translationX / escala.value),
        );
        camY.value = Math.max(
          0,
          Math.min(maxY, inicioY.value - e.translationY / escala.value),
        );
      });

    const pinca = Gesture.Pinch()
      .onStart((e) => {
        escalaInicio.value = escala.value;
        pontoX.value = camX.value + e.focalX / escala.value;
        pontoY.value = camY.value + e.focalY / escala.value;
      })
      .onUpdate((e) => {
        const novaEscala = Math.max(
          escalaMinima,
          Math.min(escalaMaxima, escalaInicio.value * e.scale),
        );
        escala.value = novaEscala;

        const maxX = Math.max(0, mapaLargura - larguraTela / novaEscala);
        const maxY = Math.max(0, mapaAltura - alturaTela / novaEscala);
        camX.value = Math.max(
          0,
          Math.min(maxX, pontoX.value - e.focalX / novaEscala),
        );
        camY.value = Math.max(
          0,
          Math.min(maxY, pontoY.value - e.focalY / novaEscala),
        );
      });

    return Gesture.Simultaneous(arrastar, pinca);
  }, [
    alturaTela,
    camX,
    camY,
    escala,
    escalaInicio,
    escalaMaxima,
    escalaMinima,
    inicioX,
    inicioY,
    larguraTela,
    mapaAltura,
    mapaLargura,
    pontoX,
    pontoY,
  ]);

  useAnimatedReaction(
    () => ({
      x: Math.floor(camX.value / tamanho / passo),
      y: Math.floor(camY.value / tamanho / passo),
    }),
    (atual, anterior) => {
      if (!anterior || atual.x !== anterior.x || atual.y !== anterior.y) {
        runOnJS(setBloco)(atual);
      }
    },
    [passo, tamanho],
  );

  return { bloco, gesto, camX, camY, escala };
}
