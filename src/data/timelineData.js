import { allMedia } from './media';

// Helper to get a safe media item (fallback if index doesn't exist)
const getMedia = (index) => {
  if (allMedia && allMedia.length > index) {
    return allMedia[index];
  }
  return { type: 'image', src: 'https://placehold.co/600x400/F8BBD0/3A2E3F?text=Memory' };
};

export const timelineData = [
  {
    year: "2015",
    title: "The Beginning",
    description: "Where it all started. The first time we met...",
    media: getMedia(0)
  },
  {
    year: "2018",
    title: "Big Moves",
    description: "That time we decided to take a leap of faith...",
    media: getMedia(5)
  },
  {
    year: "2021",
    title: "Growing Together",
    description: "Through ups and downs, we stayed strong.",
    media: getMedia(10)
  },
  {
    year: "2023",
    title: "Adventures",
    description: "Exploring the world, one city at a time.",
    media: getMedia(15)
  },
  {
    year: "2025",
    title: "Here We Are",
    description: "Celebrating you and everything you are. Happy Birthday Valerie!",
    media: getMedia(20)
  }
];
