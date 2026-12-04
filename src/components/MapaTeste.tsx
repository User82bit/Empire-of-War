import MapaSkia from "../components/MapaSkia";
import { generateTerritory } from "../services/continent/ContinentGeneretion";

const mapa = generateTerritory(800, 800, 0.01);

export default function MapaTeste() {
  return <MapaSkia mapa={mapa} />;
}
