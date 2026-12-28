import type { ImageMetadata } from 'astro';

import birdTabernacle from '../assets/works/01-bird-tabernacle.jpg';
import cupTabernacle from '../assets/works/02-cup-tabernacle.jpg';
import fireStele from '../assets/works/03-fire-stele.jpg';
import vesicaStele from '../assets/works/04-vesica-stele.jpg';
import edensWaters from '../assets/works/05-edens-waters.jpg';
import faceTabernacle from '../assets/works/06-face-tabernacle.jpg';
import miriamsCup from '../assets/works/07-miriams-cup.jpg';
import studyEntry from '../assets/works/08-study-entry.jpg';
import embodiedLight from '../assets/works/09-embodied-light.jpg';
import pieta from '../assets/works/10-pieta.jpg';
import processionalCross from '../assets/works/11-processional-cross.jpg';
import birdTable from '../assets/works/12-bird-table.jpg';
import vesicaDiskos from '../assets/works/13-vesica-diskos.jpg';
import studyExit from '../assets/works/14-study-exit.jpg';

export interface Work {
  number: number;
  title: string;
  /** May contain <em>. Shown in the catalogue, and used as alt text in the galleries. */
  description: string;
  image: ImageMetadata;
  /** Which part of the photo shows in the square catalogue thumbnail. */
  thumbnail?: { position: string; zoom?: number };
}

export const tabernacles: Work[] = [
  {
    number: 1,
    title: 'Bird Tabernacle',
    description:
      'The box offers alternative perches for an ancient glass “bird” and a new wire “nest” inscribed with a Tibetan prayer: “Do not abandon me.”',
    image: birdTabernacle,
    thumbnail: { position: '50% 41%' },
  },
  {
    number: 2,
    title: 'Cup Tabernacle',
    description:
      'Seen from above, the open dome of this bronze sanctuary funnels light onto a gilded cup, the radiant presence in the cave-like interior.',
    image: cupTabernacle,
  },
  {
    number: 3,
    title: 'Fire Stele',
    description:
      'The stone abstraction of a tree trunk supports a fireplace where burning wood recalls the life-giving warmth that begins and ends in dust.',
    image: fireStele,
  },
  {
    number: 4,
    title: 'Vesica Stele',
    description:
      'An ancient fertility symbol, <em>vesica</em> in Latin, inspired the curves of a garden stele, or upright shaft, that gracefully channels rainwater.',
    image: vesicaStele,
    thumbnail: { position: '96% 50%', zoom: 2 },
  },
  {
    number: 5,
    title: 'Eden’s Waters',
    description:
      'A vase inside a bronze urn holds a freshly cut branch, a memento of the Tree of Life that flourished in Adam and Eve’s lost paradise.',
    image: edensWaters,
  },
  {
    number: 6,
    title: 'Face Tabernacle',
    description:
      'Inspired by American Indian lore, a two-part wooden “mask” slides open to expose its animate “spirit” (a Lauretta Vinciarelli watercolor).',
    image: faceTabernacle,
  },
  {
    number: 7,
    title: 'Miriam’s Cup',
    description:
      'Drapery-like doors guard a cup for use at Seders. This nod to the biblical Miriam’s well honors women’s ongoing contributions to Judaism.',
    image: miriamsCup,
  },
];

export const tabernacleStudy: Work[] = [
  {
    number: 8,
    title: 'Tabernacle Study (Entry)',
    description:
      'A Chinese scholar’s rock (left) and LaRosa’s <em>Face Tabernacle</em> (right) flank the door to the study the artist regards as his own tabernacle.',
    image: studyEntry,
  },
  {
    number: 9,
    title: 'Embodied Light',
    description:
      'Although the marble niche and porcelain vessel allude to specific Christian rites, their luminosity evokes nonsectarian transcendence.',
    image: embodiedLight,
  },
  {
    number: 10,
    title: 'Pietà',
    description:
      'Summoning up the Passion, Lamentation, and Entombment, the flow of a bronze-cast root embodies Mary’s veil, her tears, and Jesus’ shroud.',
    image: pieta,
    thumbnail: { position: '50% 2%' },
  },
  {
    number: 11,
    title: 'Processional Cross',
    description:
      'This version of the T-shaped, or tau, cross (a storied Christian emblem) stands ready to be hoisted from its base and carried forward.',
    image: processionalCross,
    thumbnail: { position: '50% 0%' },
  },
  {
    number: 12,
    title: 'Bird Table',
    description:
      'An egg-shaped wooden top, a claw-like tripod base (not shown), and a roosting bronze bird compose a domestic homage to avian life cycles.',
    image: birdTable,
    thumbnail: { position: '50% 0%' },
  },
  {
    number: 13,
    title: 'Vesica Diskos',
    description:
      'The endless circle of a communion plate haloes a crushed pinecone’s mortal remains (found by LaRosa on a nature walk and cast in bronze).',
    image: vesicaDiskos,
  },
  {
    number: 14,
    title: 'Tabernacle Study (Exit)',
    description:
      'Mounted on the interior wall above LaRosa’s study door, his <em>Calvary Diptych</em> confers a benediction on every return to the outside world.',
    image: studyExit,
  },
];

export const plainText = (html: string) => html.replace(/<[^>]+>/g, '');
