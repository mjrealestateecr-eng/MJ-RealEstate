import type { PhotoData } from "@/components/ui/Photo";

/** Stock photos from Unsplash, credited in README.md. `stock` adds the "Representative image" caption. */
const stock = (file: string, alt: string): PhotoData => ({ src: `/photos/${file}.jpg`, alt, stock: true });

export const photos = {
  plots: stock("plots-aerial", "Marked-out plots beside a village, seen from the air"),
  palmGrove: stock("palm-grove", "Dirt track through a coconut grove"),
  redRoad: stock("red-earth-road", "Red earth road between green fields"),
  openLand: stock("open-land", "Open grass land edged by trees"),
  boundary: stock("fenced-road", "Post-and-wire fence along a sandy road lined with palms"),
  realty: stock("fields-aerial", "Green fields divided by a narrow road, seen from the air"),
  coastRoad: stock("beach-aerial", "Empty beach and surf seen from above"),
  stone: stock("stone", "Wall of rough stone in warm colours"),
  wood: stock("wood", "Close-up of red-brown wood grain"),
  plaster: stock("plaster", "Rough pale wall surface"),
  drawings: stock("drawings", "Hands drawing on a plan beside a scale ruler"),
  site: stock("columns", "New concrete columns with steel rods against the sky"),
  longRoof: stock("house-long-roof", "House with a sloping roof, a timber upper floor and a stone base"),
  stonePillars: stock("house-stone-pillars", "House with stone pillars and tall lit windows among trees"),
  builders: stock("house-palms", "White house with a tall timber door and palms"),
  stoneWalls: stock("house-stone-walls", "House with pale stone walls and dark timber cladding"),
  pool: stock("house-pool", "Pool beside an open timber-lined room and planting"),
  whiteFrame: stock("house-white-frame", "White-framed house with timber screens behind palms"),
  living: stock("living-room", "Living room with a timber floor and cane sofas"),
  staircase: stock("staircase", "Timber staircase against a white wall"),
  bedroom: stock("bedroom", "Daylit bedroom with a timber bed"),
  kitchen: stock("kitchen", "Kitchen and dining area with an oval timber table"),
  kitchenIsland: stock("kitchen-island", "Bright kitchen with a timber and plaster counter"),
};
