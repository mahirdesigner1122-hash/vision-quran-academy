export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: "Who can join Vision Quran Academy?",
    a: "Students of all ages — children, teens, and adults — are welcome, regardless of prior experience.",
  },
  {
    q: "Do you offer one-to-one classes?",
    a: "Yes, every class is one-to-one between a student and their teacher for focused, personal learning.",
  },
  {
    q: "Do you teach children?",
    a: "Yes, our teachers are experienced in teaching children with patience and age-appropriate methods.",
  },
  {
    q: "Do you offer female Quran teachers?",
    a: "Yes, female teachers are available, particularly for female students and young children whose families prefer a female teacher.",
  },
  {
    q: "Do you offer male Quran teachers?",
    a: "Yes, male teachers are also available, including specialists in Tajweed and Hifz (memorization).",
  },
  {
    q: "What courses do you offer?",
    a: "Noorani Qaida, Quran Reading, Quran with Tajweed, Quran Memorization (Hifz), Islamic Studies, and Quran Translation.",
  },
  {
    q: "Do you teach Quran with Tajweed?",
    a: "Yes, Tajweed is taught as its own course and is woven into our Quran Reading and Memorization classes as well.",
  },
  {
    q: "Do you offer Hifz classes?",
    a: "Yes, we offer structured Quran Memorization (Hifz) classes with ongoing revision support.",
  },
  {
    q: "Can beginners join?",
    a: "Yes. Beginners typically start with Noorani Qaida to build correct letter recognition and pronunciation before moving to Quran Reading.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes, you can book a free trial class to experience our teaching before enrolling.",
  },
  {
    q: "Do you teach students outside Pakistan?",
    a: "Yes, classes are conducted entirely online, so students anywhere in the world can join.",
  },
  {
    q: "What are the class timings?",
    a: "Timings are flexible and arranged around your schedule and timezone.",
  },
  {
    q: "How do online Quran classes work?",
    a: "Classes are conducted live online, one-to-one with your teacher, using a video call platform agreed with your teacher after you get in touch.",
  },
];

export function pickFaqs(questions: string[]): FaqItem[] {
  return questions
    .map((q) => FAQS.find((item) => item.q === q))
    .filter((item): item is FaqItem => Boolean(item));
}
