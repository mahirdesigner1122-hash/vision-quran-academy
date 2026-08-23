import { pickFaqs } from "@/lib/faq-data";

export type PageContent = {
  slug: string;
  kind: "service" | "location";
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  whoFor: string;
  whatYouLearn: string[];
  howItWorks: string;
  teacherNote: string;
  scheduling: string;
  faqs: ReturnType<typeof pickFaqs>;
  relatedSlugs: string[];
  whatsappCourseName: string;
};

export const SERVICES: PageContent[] = [
  {
    slug: "online-quran-classes",
    kind: "service",
    title: "Online Quran Classes for Kids and Adults",
    metaDescription:
      "One-to-one online Quran classes for kids and adults, covering reading, Tajweed, memorization and Islamic studies, with flexible scheduling and a free trial.",
    h1: "Online Quran Classes for Kids and Adults",
    intro:
      "Vision Quran Academy offers personalized, one-to-one online Quran classes for students of every age and level. Rather than a fixed group curriculum, each class is built around where you or your child are starting from and what you want to achieve.",
    whoFor:
      "This is for anyone who wants to learn the Quran from home — young children just starting to recognize Arabic letters, adults returning to reading after years away, and everyone in between.",
    whatYouLearn: [
      "Correct Arabic letter recognition and pronunciation (for beginners)",
      "Fluent, confident Quran reading",
      "Tajweed rules for accurate recitation",
      "A path toward memorization if that's your goal",
      "Basic understanding of what you're reciting",
    ],
    howItWorks:
      "After you get in touch on WhatsApp, we discuss your (or your child's) current level and goals, then arrange a free trial class at a convenient time. From there, your teacher builds a steady learning plan around your schedule.",
    teacherNote:
      "Classes are one-to-one, and both male and female teachers are available — let us know your preference when you get in touch.",
    scheduling:
      "Because everything is online, class times are arranged around your timezone rather than a fixed school-style timetable.",
    faqs: pickFaqs([
      "Who can join Vision Quran Academy?",
      "Do you offer a free trial?",
      "What are the class timings?",
    ]),
    relatedSlugs: ["quran-classes-for-kids", "quran-with-tajweed", "noorani-qaida"],
    whatsappCourseName: "your online Quran classes",
  },
  {
    slug: "quran-classes-for-kids",
    kind: "service",
    title: "Online Quran Classes for Kids",
    metaDescription:
      "Gentle, one-to-one online Quran classes for children, taught by patient teachers with age-appropriate methods. Book a free trial class.",
    h1: "Online Quran Classes for Kids",
    intro:
      "Learning the Quran as a child works best with patience, repetition, and a teacher who knows how to hold a young learner's attention. Our children's classes are one-to-one, so the pace is entirely set by your child rather than a group.",
    whoFor:
      "Parents looking for a calm, structured way for their child to learn Quran reading, Tajweed, or memorization from home, without the pressure of a classroom setting.",
    whatYouLearn: [
      "Letter recognition and basic pronunciation through Noorani Qaida",
      "Reading short verses with growing confidence",
      "Correct Tajweed habits from the start",
      "Simple memorization of short surahs, building up gradually",
    ],
    howItWorks:
      "Message us on WhatsApp with your child's age and current level. We'll arrange a free trial class so you can see how your child responds to the teacher before committing to a regular schedule.",
    teacherNote:
      "Teachers experienced with children are available, including female teachers — many parents prefer this for younger children, and you're welcome to ask for it.",
    scheduling:
      "Class times are arranged around school hours and your family's routine, in your own timezone.",
    faqs: pickFaqs([
      "Do you teach children?",
      "Do you offer female Quran teachers?",
      "Can beginners join?",
    ]),
    relatedSlugs: ["noorani-qaida", "online-quran-classes", "quran-with-tajweed"],
    whatsappCourseName: "Quran classes for my child",
  },
  {
    slug: "quran-with-tajweed",
    kind: "service",
    title: "Quran Classes with Tajweed",
    metaDescription:
      "Learn Quran with Tajweed online through one-to-one classes focused on correct pronunciation, articulation points, and recitation rules.",
    h1: "Quran Classes with Tajweed",
    intro:
      "Tajweed is the set of rules that govern how the Quran is correctly pronounced and recited. Our Tajweed classes focus specifically on articulation points (makharij), letter characteristics, and recitation rules, whether you're starting fresh or refining reading you already have.",
    whoFor:
      "Students who can already read Quran to some degree but want to recite it correctly and confidently, as well as beginners who want to build correct habits from day one.",
    whatYouLearn: [
      "Correct articulation points (makharij) for each Arabic letter",
      "Rules of noon and meem sakinah, madd, qalqalah and other core Tajweed rules",
      "How to apply Tajweed rules while reading, not just in theory",
      "Gradual improvement through guided, corrected practice",
    ],
    howItWorks:
      "Your teacher listens to your current recitation in an early class, identifies specific areas to work on, and builds a focused plan around them rather than a generic syllabus.",
    teacherNote:
      "Tajweed specialists are available among both our male and female teachers.",
    scheduling:
      "Sessions are scheduled one-to-one at times that suit you, wherever you're based.",
    faqs: pickFaqs([
      "Do you teach Quran with Tajweed?",
      "Can beginners join?",
      "Do you offer a free trial?",
    ]),
    relatedSlugs: ["quran-reading", "online-hifz-classes", "online-quran-classes"],
    whatsappCourseName: "Quran with Tajweed",
  },
  {
    slug: "online-hifz-classes",
    kind: "service",
    title: "Online Hifz Classes (Quran Memorization)",
    metaDescription:
      "Structured online Hifz classes for Quran memorization, with one-to-one teaching and ongoing revision support for children and adults.",
    h1: "Online Hifz Classes (Quran Memorization)",
    intro:
      "Hifz — memorizing the Quran — is a long-term commitment that works best with consistency, correct Tajweed, and steady revision. Our Hifz classes are one-to-one so your teacher can pace new memorization against how well earlier portions are retained.",
    whoFor:
      "Students (children or adults) who have a solid Quran reading foundation and Tajweed already, and are ready to begin or continue memorizing.",
    whatYouLearn: [
      "New memorization (hifz-e-jadeed) in manageable daily portions",
      "Structured revision (dor/sabaqi) of previously memorized portions",
      "Tajweed correction woven into memorization, not treated separately",
      "A realistic, sustainable pace rather than an unrealistic rush",
    ],
    howItWorks:
      "We start with an honest conversation about your current memorization (if any) and reading level, then agree a daily portion size and revision routine your teacher will check each class.",
    teacherNote:
      "We have memorization-focused teachers among both our male and female staff.",
    scheduling:
      "Hifz benefits from consistency, so we work with you to find a regular daily or near-daily time slot that fits your timezone and routine.",
    faqs: pickFaqs([
      "Do you offer Hifz classes?",
      "Do you teach Quran with Tajweed?",
      "What are the class timings?",
    ]),
    relatedSlugs: ["quran-with-tajweed", "quran-reading", "online-quran-classes"],
    whatsappCourseName: "online Hifz (memorization) classes",
  },
  {
    slug: "noorani-qaida",
    kind: "service",
    title: "Noorani Qaida Classes Online",
    metaDescription:
      "Start with Noorani Qaida — the foundation course teaching correct Arabic letter recognition and pronunciation before Quran reading.",
    h1: "Noorani Qaida Classes Online",
    intro:
      "Noorani Qaida is the traditional starting point for learning to read the Quran — it teaches Arabic letters, their forms, basic vowel signs, and simple joining rules before moving into full Quran reading. It's often the very first course for beginners of any age.",
    whoFor:
      "Complete beginners, most commonly young children starting their Quran journey, but equally suitable for adults who never learned to read Arabic script.",
    whatYouLearn: [
      "The Arabic alphabet and its different letter forms",
      "Basic vowel signs (harakat) and how they change pronunciation",
      "Simple letter-joining rules",
      "A confident foundation for moving into Quran Reading",
    ],
    howItWorks:
      "Classes move at a pace suited to the learner — children usually take this gradually and enjoyably, while motivated adults can often move a little faster.",
    teacherNote:
      "Teachers experienced specifically with beginners are available, including female teachers for younger children where preferred.",
    scheduling:
      "Short, frequent sessions work well for this stage — we'll agree a schedule that suits your routine and timezone.",
    faqs: pickFaqs([
      "Can beginners join?",
      "Do you teach children?",
      "Do you offer a free trial?",
    ]),
    relatedSlugs: ["quran-reading", "quran-classes-for-kids", "online-quran-classes"],
    whatsappCourseName: "Noorani Qaida",
  },
  {
    slug: "quran-reading",
    kind: "service",
    title: "Quran Reading Classes Online",
    metaDescription:
      "Build fluent, confident Quran reading through one-to-one online classes, moving at your own pace with correction and guided practice.",
    h1: "Quran Reading Classes Online",
    intro:
      "Quran Reading classes build on Noorani Qaida (or existing basic reading ability) to develop fluency — reading longer passages smoothly and correctly, rather than word by word.",
    whoFor:
      "Students who know their Arabic letters and basic vowel signs and are ready to build real reading fluency, whether they're children progressing from Qaida or adults strengthening rusty reading skills.",
    whatYouLearn: [
      "Reading full verses and pages with increasing fluency",
      "Correct pronunciation reinforced through repetition and correction",
      "Early Tajweed habits introduced naturally during reading",
      "Confidence reading unfamiliar passages, not just memorized ones",
    ],
    howItWorks:
      "Your teacher listens to you read each class, corrects mistakes in real time, and gradually increases the length and difficulty of what you read as your fluency improves.",
    teacherNote:
      "Both male and female teachers are available for this course.",
    scheduling:
      "Regular, shorter sessions tend to build fluency faster than infrequent long ones — we'll help you find a rhythm that fits your life.",
    faqs: pickFaqs([
      "What courses do you offer?",
      "Can beginners join?",
      "What are the class timings?",
    ]),
    relatedSlugs: ["noorani-qaida", "quran-with-tajweed", "online-hifz-classes"],
    whatsappCourseName: "Quran Reading",
  },
  {
    slug: "islamic-studies",
    kind: "service",
    title: "Online Islamic Studies Classes",
    metaDescription:
      "One-to-one online Islamic Studies classes covering Seerah and core Islamic knowledge, for children and adults alongside or after Quran classes.",
    h1: "Online Islamic Studies Classes",
    intro:
      "Alongside Quran classes, many students want a broader grounding in Islamic knowledge — the life of the Prophet ﷺ (Seerah), basic Islamic beliefs and practices, and how to apply them day to day. Our Islamic Studies classes cover this in a one-to-one, discussion-friendly format.",
    whoFor:
      "Children and adults who want structured Islamic knowledge alongside their Quran learning, or as a standalone course.",
    whatYouLearn: [
      "Seerah — the life of the Prophet Muhammad ﷺ",
      "Core Islamic beliefs and practices explained clearly",
      "Age-appropriate discussion and Q&A, not just lecture-style teaching",
    ],
    howItWorks:
      "Classes are conversational and one-to-one, allowing your teacher to answer real questions rather than working through material in isolation.",
    teacherNote:
      "Both male and female teachers are available for Islamic Studies.",
    scheduling:
      "Sessions are scheduled around your timezone, often alongside Quran classes for the same student.",
    faqs: pickFaqs([
      "What courses do you offer?",
      "Who can join Vision Quran Academy?",
      "Do you offer a free trial?",
    ]),
    relatedSlugs: ["online-quran-classes", "quran-classes-for-kids", "quran-reading"],
    whatsappCourseName: "Islamic Studies",
  },
];

export const LOCATIONS: PageContent[] = [
  {
    slug: "quran-classes-usa",
    kind: "location",
    title: "Online Quran Classes for Students in the USA",
    metaDescription:
      "Online Quran classes for students in the USA — one-to-one Quran reading, Tajweed and Hifz classes scheduled around US timezones.",
    h1: "Online Quran Classes for Students in the USA",
    intro:
      "Because classes are entirely online, students across the USA can join Vision Quran Academy without needing an in-person academy nearby. Class timings are arranged around your local US timezone, whether you're on the East Coast, West Coast, or in between.",
    whoFor:
      "Muslim families and individuals in the USA looking for a personal, one-to-one alternative to in-person weekend Islamic schools or large group classes.",
    whatYouLearn: [
      "Quran reading and Tajweed at your own pace",
      "Noorani Qaida for beginners, including children",
      "Hifz (memorization) with ongoing revision",
      "Islamic Studies alongside Quran learning",
    ],
    howItWorks:
      "Message us on WhatsApp, share your preferred time of day (we'll work in your local US timezone), and we'll arrange a free trial class to get started.",
    teacherNote:
      "Both male and female teachers are available — many US-based families prefer a female teacher for younger children, which we can accommodate.",
    scheduling:
      "We schedule directly against your local time zone rather than a fixed regional timetable, including evening and weekend slots that tend to work well for US families.",
    faqs: pickFaqs([
      "Do you teach students outside Pakistan?",
      "What are the class timings?",
      "Do you offer a free trial?",
    ]),
    relatedSlugs: ["online-quran-classes", "quran-classes-for-kids", "quran-with-tajweed"],
    whatsappCourseName: "online Quran classes (USA timing)",
  },
  {
    slug: "quran-classes-uk",
    kind: "location",
    title: "Online Quran Classes for Students in the UK",
    metaDescription:
      "Online Quran classes for students in the UK — one-to-one Quran reading, Tajweed, Hifz and Islamic Studies scheduled around UK time.",
    h1: "Online Quran Classes for Students in the UK",
    intro:
      "Students across the UK can learn Quran from home through our one-to-one online classes, with timings arranged around UK time rather than a fixed overseas schedule.",
    whoFor:
      "UK-based Muslim families and adult learners wanting personal, flexible Quran education without the commute to an in-person madrassah.",
    whatYouLearn: [
      "Quran reading and Tajweed",
      "Noorani Qaida for young or beginner learners",
      "Hifz with structured revision",
      "Islamic Studies covering Seerah and core knowledge",
    ],
    howItWorks:
      "Get in touch on WhatsApp with your preferred time of day in UK time, and we'll set up a free trial class before you commit to a regular schedule.",
    teacherNote:
      "Male and female teachers are both available, which many UK parents find useful when choosing a teacher for a daughter or young child.",
    scheduling:
      "After-school evening slots and weekend timings in UK time are commonly used by our UK students.",
    faqs: pickFaqs([
      "Do you teach students outside Pakistan?",
      "What are the class timings?",
      "Do you offer female Quran teachers?",
    ]),
    relatedSlugs: ["online-quran-classes", "quran-classes-for-kids", "online-hifz-classes"],
    whatsappCourseName: "online Quran classes (UK timing)",
  },
  {
    slug: "quran-classes-canada",
    kind: "location",
    title: "Online Quran Classes for Students in Canada",
    metaDescription:
      "Online Quran classes for students in Canada — one-to-one Quran reading, Tajweed and Hifz classes scheduled around Canadian time zones.",
    h1: "Online Quran Classes for Students in Canada",
    intro:
      "Vision Quran Academy teaches students across Canada online, with class times arranged around your local Canadian time zone — from Pacific to Atlantic.",
    whoFor:
      "Canadian families and adult learners looking for a one-to-one alternative to in-person weekend Quran schools, especially useful in areas without a nearby academy.",
    whatYouLearn: [
      "Quran reading and Tajweed",
      "Noorani Qaida for beginners",
      "Hifz (memorization) with revision support",
      "Islamic Studies alongside Quran classes",
    ],
    howItWorks:
      "Reach out on WhatsApp with your city or time zone, and we'll arrange a free trial class at a convenient time before setting a regular schedule.",
    teacherNote:
      "Both male and female teachers are available for Canadian students.",
    scheduling:
      "We work directly around your local Canadian time, including evenings and weekends.",
    faqs: pickFaqs([
      "Do you teach students outside Pakistan?",
      "What are the class timings?",
      "Do you offer a free trial?",
    ]),
    relatedSlugs: ["online-quran-classes", "noorani-qaida", "quran-with-tajweed"],
    whatsappCourseName: "online Quran classes (Canada timing)",
  },
  {
    slug: "quran-classes-uae",
    kind: "location",
    title: "Online Quran Classes for Students in the UAE",
    metaDescription:
      "Online Quran classes for students in the UAE — one-to-one Quran reading, Tajweed, Hifz and Islamic Studies scheduled around UAE time.",
    h1: "Online Quran Classes for Students in the UAE",
    intro:
      "Students in the UAE can join Vision Quran Academy's one-to-one online classes, with timings arranged around Gulf Standard Time to fit school, work, and family routines.",
    whoFor:
      "Families and adult learners in the UAE wanting personal, flexible Quran education alongside busy school or work schedules.",
    whatYouLearn: [
      "Quran reading and Tajweed",
      "Noorani Qaida for young or beginner learners",
      "Hifz with structured, ongoing revision",
      "Islamic Studies covering Seerah and core knowledge",
    ],
    howItWorks:
      "Message us on WhatsApp with your preferred time in UAE time, and we'll set up a free trial class before agreeing a regular schedule.",
    teacherNote:
      "Both male and female teachers are available, which many UAE-based families use when choosing a teacher for their children.",
    scheduling:
      "Evening and weekend slots in Gulf Standard Time are commonly used by our UAE students, though timing is flexible around your routine.",
    faqs: pickFaqs([
      "Do you teach students outside Pakistan?",
      "What are the class timings?",
      "Do you offer female Quran teachers?",
    ]),
    relatedSlugs: ["online-quran-classes", "online-hifz-classes", "quran-classes-for-kids"],
    whatsappCourseName: "online Quran classes (UAE timing)",
  },
];

export const ALL_PAGES: PageContent[] = [...SERVICES, ...LOCATIONS];

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);
export const LOCATION_SLUGS = LOCATIONS.map((l) => l.slug);

export function getPageContent(slug: string): PageContent | undefined {
  return ALL_PAGES.find((p) => p.slug === slug);
}
