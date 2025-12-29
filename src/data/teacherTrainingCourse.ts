import { Course } from '@/types/lms';

export const teacherTrainingCourse: Course = {
  id: 'teacher-training-1',
  title: 'Teacher Training Certification',
  description: 'Professional development course for educators to enhance teaching methodologies and classroom management skills.',
  class: 'Professional',
  price: 9999,
  thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500',
  instructor: 'Dr. Maria Rodriguez',
  duration: '12 weeks',
  type: 'teacher-training',
  subjects: [
    {
      id: 'tt-subj-1',
      title: 'Modern Teaching Methodologies',
      description: 'Explore innovative teaching approaches and classroom strategies',
      chapters: [
        {
          id: 'tt-ch-1',
          title: 'Active Learning Techniques',
          contents: [
            {
              id: 'tt-content-1',
              title: 'Introduction to Active Learning',
              type: 'video',
              url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
              duration: '25 min'
            }
          ]
        }
      ]
    }
  ]
};
