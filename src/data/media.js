// Automatically load all media files using Vite's import.meta.glob
// This ensures ALL images and videos in the folders are used without manual importing

// Load all images from the Images folder
const imageModules = import.meta.glob('../assets/Jaiyeola/Images/*.{jpg,jpeg,png,webp}', { 
  eager: true, 
  query: '?url',
  import: 'default'
});

// Load all videos from the Jaiyeola folder
const videoModules = import.meta.glob('../assets/Jaiyeola/*.{mp4,webm}', { 
  eager: true, 
  query: '?url',
  import: 'default'
});

// Helper to transform the glob object into our array format
const formatMedia = (modules, type) => {
  return Object.values(modules).map(src => ({
    type,
    src
  }));
};

// Combine and shuffle the array so it's random every time
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const allMedia = [
  ...formatMedia(imageModules, 'image'),
  ...formatMedia(videoModules, 'video')
];

export const backgroundMedia = shuffleArray(allMedia);
