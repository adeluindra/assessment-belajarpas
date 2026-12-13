import { QuizQuestion } from "@/types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "When learning something new, I prefer:",
    options: [
      { id: "1v", text: "Seeing pictures, diagrams, or videos.", style: "visual" },
      { id: "1a", text: "Listening to explanations.", style: "auditory" },
      { id: "1k", text: "Practicing directly.", style: "kinesthetic" },
    ],
  },
  {
    id: 2,
    question: "When remembering information, I usually:",
    options: [
      { id: "2v", text: "Remember images and written notes.", style: "visual" },
      { id: "2a", text: "Remember conversations and sounds.", style: "auditory" },
      { id: "2k", text: "Remember activities and experiences.", style: "kinesthetic" },
    ],
  },
  {
    id: 3,
    question: "My preferred way to study is:",
    options: [
      { id: "3v", text: "Reading books and looking at diagrams.", style: "visual" },
      { id: "3a", text: "Listening to lectures or discussions.", style: "auditory" },
      { id: "3k", text: "Doing exercises and simulations.", style: "kinesthetic" },
    ],
  },
  {
    id: 4,
    question: "When following instructions, I prefer:",
    options: [
      { id: "4v", text: "Written instructions with illustrations.", style: "visual" },
      { id: "4a", text: "Verbal explanations.", style: "auditory" },
      { id: "4k", text: "Demonstrations that I can follow directly.", style: "kinesthetic" },
    ],
  },
  {
    id: 5,
    question: "During a presentation, I pay more attention to:",
    options: [
      { id: "5v", text: "Slides, charts, and visual materials.", style: "visual" },
      { id: "5a", text: "The speaker's explanation.", style: "auditory" },
      { id: "5k", text: "Demonstrations and interactive activities.", style: "kinesthetic" },
    ],
  },
  {
    id: 6,
    question: "When studying difficult material, I usually:",
    options: [
      { id: "6v", text: "Create summaries, diagrams, or mind maps.", style: "visual" },
      { id: "6a", text: "Discuss the material with others.", style: "auditory" },
      { id: "6k", text: "Practice and experiment.", style: "kinesthetic" },
    ],
  },
  {
    id: 7,
    question: "When learning a new application, I prefer:",
    options: [
      { id: "7v", text: "Looking at screenshots or tutorials.", style: "visual" },
      { id: "7a", text: "Listening to someone explain it.", style: "auditory" },
      { id: "7k", text: "Exploring and trying its features myself.", style: "kinesthetic" },
    ],
  },
  {
    id: 8,
    question: "When preparing for an examination, I prefer:",
    options: [
      { id: "8v", text: "Reviewing notes and visual summaries.", style: "visual" },
      { id: "8a", text: "Explaining the material aloud.", style: "auditory" },
      { id: "8k", text: "Practicing questions and exercises.", style: "kinesthetic" },
    ],
  },
];