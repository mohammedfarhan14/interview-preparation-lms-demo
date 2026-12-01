import type { Course } from './types'

export const initialCourses: Course[] = [
  {
    id: 'course-dsa', title: 'Data Structures & Algorithms', subtitle: 'Think clearly. Solve confidently.',
    category: 'Engineering', level: 'Intermediate', duration: '8 weeks', tutor: 'Aarav Mehta',
    color: 'violet', status: 'Published', students: 1248, rating: '4.9',
    description: 'Build problem-solving confidence with patterns, complexity analysis and interview-style practice.',
    modules: [
      { id: 'm-dsa-1', title: 'Foundations', lessons: [
        { id: 'l-dsa-1', title: 'How to approach a coding problem', duration: '18 min', resources: [{ id: 'r-dsa-1', title: 'Problem-solving framework', description: 'A repeatable framework for breaking down interview questions.', type: 'PDF', url: '/samples/problem-solving-framework.pdf' }] },
        { id: 'l-dsa-2', title: 'Time and space complexity', duration: '24 min', resources: [{ id: 'r-dsa-2', title: 'Big-O complexity guide', description: 'A quick reference to common complexity classes.', type: 'PDF', url: '/samples/big-o-guide.pdf' }] }
      ]},
      { id: 'm-dsa-2', title: 'Core data structures', lessons: [
        { id: 'l-dsa-3', title: 'Arrays and strings', duration: '32 min', resources: [{ id: 'r-dsa-3', title: 'Arrays practice session', description: 'Walk through common array patterns.', type: 'Video', url: 'https://www.youtube.com/embed/8hly31xKli0' }] },
        { id: 'l-dsa-4', title: 'Linked lists and stacks', duration: '28 min', resources: [{ id: 'r-dsa-4', title: 'Data structures notes', description: 'Concept notes and examples.', type: 'Document', url: '#' }] }
      ]}
    ]
  },
  {
    id: 'course-java', title: 'Java Interview Essentials', subtitle: 'From fundamentals to confident answers.',
    category: 'Programming', level: 'Beginner', duration: '5 weeks', tutor: 'Priya Sharma',
    color: 'amber', status: 'Published', students: 864, rating: '4.8',
    description: 'Revise core Java, object-oriented principles, collections and frequently asked interview questions.',
    modules: [
      { id: 'm-java-1', title: 'Java fundamentals', lessons: [
        { id: 'l-java-1', title: 'OOP concepts in practice', duration: '26 min', resources: [{ id: 'r-java-1', title: 'OOP interview handbook', description: 'The four pillars, with practical examples.', type: 'PDF', url: '/samples/oop-handbook.pdf' }] },
        { id: 'l-java-2', title: 'Collections framework', duration: '30 min', resources: [{ id: 'r-java-2', title: 'Collections visual guide', description: 'Choose the right collection for the task.', type: 'PDF', url: '/samples/collections-guide.pdf' }] }
      ]}
    ]
  },
  {
    id: 'course-sql', title: 'SQL & Database Design', subtitle: 'Query with purpose. Model with confidence.',
    category: 'Data', level: 'Beginner', duration: '4 weeks', tutor: 'Aarav Mehta',
    color: 'blue', status: 'Published', students: 692, rating: '4.9',
    description: 'Learn relational design, joins, aggregation, indexes and query reasoning for technical interviews.',
    modules: [
      { id: 'm-sql-1', title: 'Query fundamentals', lessons: [
        { id: 'l-sql-1', title: 'SELECT, filtering and sorting', duration: '20 min', resources: [{ id: 'r-sql-1', title: 'SQL query cheat sheet', description: 'Common query patterns at a glance.', type: 'PDF', url: '/samples/sql-cheatsheet.pdf' }] },
        { id: 'l-sql-2', title: 'Joins explained visually', duration: '22 min', resources: [{ id: 'r-sql-2', title: 'SQL joins walkthrough', description: 'Understand inner, left and full joins.', type: 'Video', url: 'https://www.youtube.com/embed/9yeOJ0ZMUYw' }] }
      ]}
    ]
  },
  {
    id: 'course-hr', title: 'HR & Behavioural Interviews', subtitle: 'Make your experience your strongest answer.',
    category: 'Career Skills', level: 'All levels', duration: '3 weeks', tutor: 'Priya Sharma',
    color: 'rose', status: 'Published', students: 1530, rating: '4.9',
    description: 'Structure compelling behavioural answers, communicate clearly and prepare for common HR rounds.',
    modules: [
      { id: 'm-hr-1', title: 'Tell your story', lessons: [
        { id: 'l-hr-1', title: 'The STAR answer method', duration: '16 min', resources: [{ id: 'r-hr-1', title: 'STAR method worksheet', description: 'Plan concise, evidence-based interview stories.', type: 'PDF', url: '/samples/star-worksheet.pdf' }] }
      ]}
    ]
  }
]
