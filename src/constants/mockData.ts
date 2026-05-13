export interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: string;
}

export const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'Project Ideas',
    content: '1. Notes App with premium UI\n2. Fitness Tracker\n3. Budgeting Tool',
    timestamp: 'May 12, 2026',
  },
  {
    id: '2',
    title: 'Grocery List',
    content: 'Milk, Eggs, Bread, Avocados, Coffee beans, Oat milk.',
    timestamp: 'May 11, 2026',
  },
  {
    id: '3',
    title: 'Meeting Notes',
    content: 'Discussed the new design system and the timeline for the Q3 release.',
    timestamp: 'May 10, 2026',
  },
  {
    id: '4',
    title: 'Book Recommendations',
    content: 'The Pragmatic Programmer, Clean Code, Refactoring.',
    timestamp: 'May 08, 2026',
  },
  {
    id: '5',
    title: 'Travel Plans',
    content: 'Booking flights for the summer trip to Japan. Check out Kyoto and Osaka.',
    timestamp: 'May 05, 2026',
  },
];
