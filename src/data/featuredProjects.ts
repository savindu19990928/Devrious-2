export interface FeaturedProjectCard {
  slug: string;
  title: string;
  category: string;
  url?: string;
  confidentialUi?: boolean;
  image: string;
  desktopImage: string;
  desktopVideo?: string;
  mobileImage?: string;
}

export const featuredProjects: FeaturedProjectCard[] = [
  {
    slug: 'arrow-ventures',
    title: 'Arrow Ventures',
    category: 'Electric Mobility E-Commerce Platform',
    url: 'https://www.arrowventures.lk/',
    image: '/projects/arrow-ventures-desktop.webp',
    desktopImage: '/projects/arrow-ventures-desktop.webp',
    desktopVideo: '/projects/arrow-ventures-desktop.mp4',
    mobileImage: '/projects/arrow-ventures-mobile.webp'
  },
  {
    slug: 'universal-tool-depot',
    title: 'Universal Tool Depot',
    category: 'E-Commerce & Equipment Rental Platform',
    url: 'https://www.universaltooldepot.lk/',
    image: '/projects/universal-tool-depot-desktop.webp',
    desktopImage: '/projects/universal-tool-depot-desktop.webp',
    mobileImage: '/projects/universal-tool-depot-mobile.webp'
  },
  {
    slug: 'thilaka-ayurveda',
    title: 'Thilaka Ayurveda',
    category: 'Heritage Brand Website & Digital Catalogue',
    url: 'https://www.thilakaayurveda.lk/',
    image: '/projects/thilaka-ayurveda-desktop.webp',
    desktopImage: '/projects/thilaka-ayurveda-desktop.webp',
    mobileImage: '/projects/thilaka-ayurveda-mobile.webp'
  },
  {
    slug: 'avenor-apparel',
    title: 'Avenor Apparel',
    category: 'Corporate Website',
    url: 'https://avenorapparel.lk/',
    image: '/projects/avenor-desktop.webp',
    desktopImage: '/projects/avenor-desktop.webp',
    mobileImage: '/projects/avenor-mobile.webp'
  }
];
