// Génère les nuages de points hors du fil principal.
import { creerForme, type Forme } from './formes';

self.onmessage = ({ data }: MessageEvent<{ forme: Forme; n: number }>) => {
	const nuage = creerForme(data.forme, data.n);
	(self as unknown as Worker).postMessage({ ...data, nuage }, [nuage.buffer]);
};
