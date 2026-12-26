// Free photos from Unsplash. They are loaded from its server, as Unsplash recommends.
const url = (id, width) => `https://images.unsplash.com/photo-${id}?w=${width}&q=75&auto=format&fit=crop`;

export const PHOTOS = {
  home: { src: url('1631980839613-61a08159d506', 1200), alt: 'A pile of blister packs on a light purple table' },
  bottles: { src: url('1647943746389-bcfad3d6ab7d', 1200), alt: 'Two amber glass bottles on a wooden table' },
  login: { src: url('1628602041431-5ee129400ba2', 1200), alt: 'A hand holding a blister pack above an orange table' },
};

const CATEGORY_PHOTOS = {
  Storage: { src: url('1671493229048-4dddd00ca84a', 1200), alt: 'Two small medicine bottles in sunlight' },
  'Expiry dates': { src: url('1584308666744-24d5c474f2ae', 1200), alt: 'Blister packs on a blue table' },
  Disposal: { src: url('1577401132921-cb39bb0adcff', 1200), alt: 'A pile of blister packs' },
  'General safety': { src: url('1563213126-a4273aed2016', 1200), alt: 'A pill organizer with a box for every day' },
};

/** Categories that an admin adds later get the general photo. */
export const getCategoryPhoto = (categoryName) => CATEGORY_PHOTOS[categoryName] ?? PHOTOS.bottles;

export const PHOTOGRAPHERS = 'Mathias Reding, Melany (tuinfosalud.com), Towfiqu barbhuiya, Denise Chan, Christine Sandu, Volodymyr Hryshchenko and Laurynas Me';
