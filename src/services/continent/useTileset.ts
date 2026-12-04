import { useEffect, useState } from "react";
import { Image } from "react-native";
import { Skia, SkImage } from "@shopify/react-native-skia";
import { TILESET } from "./tileset";

export function useTileset() {
  const [imagens, setImagens] = useState<SkImage[] | null>(null);

  useEffect(() => {
    let ativo = true;

    Promise.all(
      TILESET.map(async (fonte) => {
        const recurso = Image.resolveAssetSource(fonte);
        if (!recurso?.uri) return null;

        const uri = recurso.uri;
        const dados = await Skia.Data.fromURI(uri);
        return Skia.Image.MakeImageFromEncoded(dados)!;
      }),
    ).then((lista) => {
      if (ativo) {
        setImagens(
          lista.filter((imagem): imagem is SkImage => imagem !== null),
        );
      }
    });

    return () => {
      ativo = false;
    };
  }, []);

  return imagens;
}
