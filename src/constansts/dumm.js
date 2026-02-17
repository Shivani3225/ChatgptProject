export const apiKey='sk-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX';
export const dummyMessages = [
  {
    role: 'user',
    content: 'How are you',
  },
  {
    role: 'assistant', // ✅ FIXED
    content: "i'm fine how may help you today",
  },
  {
    role: 'user',
    content: 'create an image of a house',
  },
  {
    role: 'assistant', // ✅ FIXED
   content: 'https://images.unsplash.com/photo-1507149833265-60c372daea22'

  },
];
