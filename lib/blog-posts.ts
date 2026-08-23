export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date
  readingTime: string;
  body: { heading?: string; paragraphs: string[] }[];
  relatedSlugs: string[]; // service page slugs
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-learn-quran-online-as-a-beginner",
    title: "How to Learn Quran Online as a Beginner",
    description:
      "A practical starting point for absolute beginners learning to read the Quran online — what to expect, what comes first, and how to build a habit that sticks.",
    publishedAt: "2026-01-15",
    readingTime: "5 min read",
    relatedSlugs: ["noorani-qaida", "online-quran-classes"],
    body: [
      {
        paragraphs: [
          "Starting to learn the Quran as an adult beginner can feel intimidating — especially if you never learned to read Arabic script as a child. The good news is that the starting point is the same for everyone: learning the letters, not memorizing verses.",
        ],
      },
      {
        heading: "Start with the letters, not the meaning",
        paragraphs: [
          "Before reading full verses, most beginners work through a foundation course (often called Noorani Qaida) that teaches Arabic letters, their different shapes depending on position in a word, and basic vowel signs. This stage isn't about understanding meaning yet — it's about being able to sound out any word correctly.",
          "It's tempting to skip ahead to reading actual Quran text early, but rushing this stage usually means fixing bad pronunciation habits later, which takes longer than building them correctly from the start.",
        ],
      },
      {
        heading: "One-to-one pacing matters more than speed",
        paragraphs: [
          "As a beginner, the biggest advantage of one-to-one classes over group classes is that your teacher can hear exactly where you're struggling and slow down there, instead of moving on because the rest of a group is ready.",
          "There's no fixed timeline that applies to everyone — some students move through the foundation stage in a few weeks, others take a couple of months. Both are normal.",
        ],
      },
      {
        heading: "Build a short, consistent habit",
        paragraphs: [
          "Short, regular sessions — even 20-30 minutes a few times a week — tend to work better for beginners than occasional long sessions. Consistency is what turns letter-by-letter reading into fluent recitation over time.",
        ],
      },
    ],
  },
  {
    slug: "what-is-tajweed-and-why-is-it-important",
    title: "What Is Tajweed and Why Is It Important?",
    description:
      "A clear explanation of what Tajweed actually covers — articulation points, letter characteristics, and recitation rules — and why it matters even for confident readers.",
    publishedAt: "2026-01-22",
    readingTime: "4 min read",
    relatedSlugs: ["quran-with-tajweed", "quran-reading"],
    body: [
      {
        paragraphs: [
          "Tajweed literally means \"to make better\" or \"to improve.\" In the context of Quran recitation, it refers to the set of rules governing how each letter should be pronounced correctly and how letters interact with each other when read in sequence.",
        ],
      },
      {
        heading: "It's not just about speed or fluency",
        paragraphs: [
          "It's possible to read Quran fluently — quickly, without hesitation — while still mispronouncing certain letters or missing recitation rules. Fluency and correct Tajweed are related but different skills. Tajweed specifically addresses things like articulation points (where in the mouth and throat a letter is produced), letter characteristics, and rules for elongation, stopping, and letter interaction.",
        ],
      },
      {
        heading: "Why it's taught as its own focus",
        paragraphs: [
          "Because Tajweed rules apply throughout the Quran, it's usually more effective to learn them as a dedicated focus — understanding the rule, then practicing it — rather than picking them up only through incidental correction while reading.",
          "That said, Tajweed isn't only a standalone subject. Once the core rules are understood, they get reinforced naturally during regular Quran reading and memorization classes, which is where they really become habit.",
        ],
      },
      {
        heading: "Who should study Tajweed",
        paragraphs: [
          "Tajweed classes are useful both for people who already read Quran and want to recite it correctly, and for complete beginners who want to build correct habits from the very first lesson rather than correcting them later.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
