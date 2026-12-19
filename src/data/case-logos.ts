// Client logos for the case studies, by slug: one-colour SVG components
// (fill="currentColor"). `height` is in rem at homepage-card size; each
// case study page scales it up. Only the Molecular You mark needs its name
// spelled out, on its card and its case study page.
import MolecularYou from "../assets/logos/molecular-you.svg";
import JoopiterWordmark from "../assets/logos/joopiter-wordmark.svg";

// Anonymous case studies have no entry: their logo isn't shown, and mapping
// it to their slug would name them in this public repo.
export const caseLogos: Record<string, { Logo: typeof MolecularYou; height: number; showName?: boolean } | undefined> = {
	"molecular-you": { Logo: MolecularYou, height: 1.75, showName: true },
	joopiter: { Logo: JoopiterWordmark, height: 1.125 },
};
