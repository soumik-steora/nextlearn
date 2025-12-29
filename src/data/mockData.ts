import { Course } from '@/types/lms';
import { expandedCourse } from './expandedMockData';
import { teacherTrainingCourse } from './teacherTrainingCourse';

export const mockCourses: Course[] = [
  expandedCourse,
  teacherTrainingCourse,
  {
    id: '2',
    title: 'Physics Mastery',
    description: 'Explore mechanics, thermodynamics, and electromagnetism through interactive lessons.',
    class: 'Grade 10',
    price: 5499,
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=500',
    instructor: 'Prof. Michael Chen',
    duration: '14 weeks',
    subjects: [
      {
        id: 's2',
        title: 'Classical Mechanics',
        description: 'Understanding motion, forces, and energy',
        chapters: [
          {
            id: 'c2',
            title: 'Newton\'s Laws',
            contents: [
              {
                id: 'content3',
                title: 'First Law of Motion',
                type: 'video',
                url: 'https://example.com/video2',
                duration: '20 min'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Chemistry Essentials',
    description: 'From atomic structure to organic chemistry - comprehensive coverage.',
    class: 'Grade 11',
    price: 4799,
    thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=500',
    instructor: 'Dr. Emily Williams',
    duration: '10 weeks',
    subjects: []
  }
];
