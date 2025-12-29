import { Course } from '@/types/lms';

// Helper to generate practice questions
const generatePracticeQuestions = (contentTitle: string, count: number) => {
  const questions = [];
  const difficulties = ['easy', 'medium', 'hard'] as const;
  for (let i = 0; i < count; i++) {
    const type = i % 3 === 0 ? 'single' : i % 3 === 1 ? 'multiple' : 'fill';
    const difficulty = difficulties[i % 3];
    if (type === 'single') {
      questions.push({
        id: `pq_${contentTitle}_${i}`,
        type: 'single' as const,
        question: `${contentTitle} - Question ${i + 1}: What is the main concept?`,
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'Option A',
        difficulty
      });
    } else if (type === 'multiple') {
      questions.push({
        id: `pq_${contentTitle}_${i}`,
        type: 'multiple' as const,
        question: `${contentTitle} - Question ${i + 1}: Select all correct statements`,
        options: ['Statement 1', 'Statement 2', 'Statement 3', 'Statement 4'],
        correctAnswer: ['Statement 1', 'Statement 2'],
        difficulty
      });
    } else {
      questions.push({
        id: `pq_${contentTitle}_${i}`,
        type: 'fill' as const,
        question: `${contentTitle} - Question ${i + 1}: Fill in the blank: The answer is ____`,
        correctAnswer: 'correct',
        difficulty
      });
    }
  }
  return questions;
};

// Helper to generate chapter test questions
const generateChapterTestQuestions = (chapterTitle: string, count: number) => {
  const questions = [];
  const difficulties = ['easy', 'medium', 'hard'] as const;
  for (let i = 0; i < count; i++) {
    const type = i % 3 === 0 ? 'single' : i % 3 === 1 ? 'multiple' : 'fill';
    const difficulty = difficulties[i % 3];
    if (type === 'single') {
      questions.push({
        id: `ct_${chapterTitle}_${i}`,
        type: 'single' as const,
        question: `Chapter Test - Question ${i + 1}: ${chapterTitle}`,
        options: ['Choice A', 'Choice B', 'Choice C', 'Choice D'],
        correctAnswer: 'Choice A',
        difficulty
      });
    } else if (type === 'multiple') {
      questions.push({
        id: `ct_${chapterTitle}_${i}`,
        type: 'multiple' as const,
        question: `Chapter Test - Question ${i + 1}: Select multiple answers`,
        options: ['Answer 1', 'Answer 2', 'Answer 3', 'Answer 4'],
        correctAnswer: ['Answer 1', 'Answer 3'],
        difficulty
      });
    } else {
      questions.push({
        id: `ct_${chapterTitle}_${i}`,
        type: 'fill' as const,
        question: `Chapter Test - Question ${i + 1}: Complete the statement ____`,
        correctAnswer: 'answer',
        difficulty
      });
    }
  }
  return questions;
};

export const expandedCourse: Course = {
  id: '1',
  title: 'Advanced Mathematics Mastery',
  description: 'Master calculus, algebra, and geometry with comprehensive lessons and practice.',
  class: 'Grade 10',
  price: 4999,
  thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500',
  instructor: 'Dr. Sarah Johnson',
  duration: '24 weeks',
  subjects: [
    {
      id: 'subj_1',
      title: 'Calculus Fundamentals',
      description: 'Master the basics of differential and integral calculus',
      chapters: Array.from({ length: 10 }, (_, chIdx) => ({
        id: `ch_1_${chIdx + 1}`,
        title: `Chapter ${chIdx + 1}: ${['Limits', 'Derivatives', 'Integration', 'Applications', 'Series', 'Sequences', 'Functions', 'Continuity', 'Optimization', 'Related Rates'][chIdx]}`,
        contents: Array.from({ length: 30 }, (_, cIdx) => {
          const types = ['video', 'text', 'image', 'pdf', 'latex'] as const;
          const type = types[cIdx % 5];
          
          let text: string | undefined;
          if (type === 'text') {
            text = `# Detailed Lesson Content for ${cIdx + 1}\n\nThis is a comprehensive lesson covering important mathematical concepts. In this section, we'll explore fundamental principles and applications.\n\n## Key Concepts\n\n1. **Foundation Principles**: Understanding the basic building blocks is crucial for mastering advanced topics. We start by examining the core definitions and theorems that form the basis of this subject.\n\n2. **Practical Applications**: Mathematics isn't just theoretical - it has real-world applications in engineering, physics, economics, and computer science. We'll see how these concepts apply to solving practical problems.\n\n3. **Problem-Solving Strategies**: Developing effective problem-solving skills requires practice and understanding of various approaches. We'll work through examples demonstrating different techniques.\n\n## Detailed Examples\n\nLet's work through several examples to solidify your understanding:\n\n**Example 1**: Consider a fundamental problem in this topic. We approach it by first identifying what we know, what we need to find, and the relationships between variables.\n\n**Example 2**: Now let's tackle a more complex scenario that builds on the previous example. Notice how we can apply the same principles but need to think more carefully about the approach.\n\n**Example 3**: This advanced example demonstrates how multiple concepts come together. Pay attention to the step-by-step reasoning process.\n\n## Practice Problems\n\nAfter studying these examples, try solving similar problems on your own. Remember to:\n- Read the problem carefully\n- Identify the given information\n- Determine what you need to find\n- Choose an appropriate strategy\n- Show all your work\n- Check your answer\n\n## Summary\n\nIn this lesson, we covered essential concepts and their applications. Make sure you understand each section before moving forward. Review the examples and practice problems to reinforce your learning.`;
          }
          
          return {
            id: `content_1_${chIdx}_${cIdx}`,
            title: `Lesson ${cIdx + 1}: Topic ${cIdx + 1}`,
            type,
            url: type === 'video' 
              ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' 
              : type === 'pdf' 
              ? '/sample-document.pdf'
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800'
              : undefined,
            text,
            duration: type === 'video' ? `${10 + (cIdx % 20)} min` : type === 'pdf' ? '15 pages' : undefined,
            practiceExam: {
              id: `pe_1_${chIdx}_${cIdx}`,
              questions: generatePracticeQuestions(`Ch${chIdx + 1}_L${cIdx + 1}`, 10),
              maxAttempts: 3
            }
          };
        }),
        test: {
          id: `test_ch_1_${chIdx + 1}`,
          title: `Chapter ${chIdx + 1} Test`,
          questions: generateChapterTestQuestions(`Ch${chIdx + 1}`, 30),
          timeLimit: 45,
          passingScore: 70
        }
      })),
      finalTest: {
        id: 'test_subj_1_final',
        title: 'Calculus Fundamentals Final Test',
        questions: generateChapterTestQuestions('Calculus_Final', 50),
        timeLimit: 90,
        passingScore: 75
      }
    },
    {
      id: 'subj_2',
      title: 'Advanced Algebra',
      description: 'Explore polynomials, equations, and algebraic structures',
      chapters: Array.from({ length: 10 }, (_, chIdx) => ({
        id: `ch_2_${chIdx + 1}`,
        title: `Chapter ${chIdx + 1}: ${['Polynomials', 'Quadratics', 'Matrices', 'Determinants', 'Vectors', 'Complex Numbers', 'Logarithms', 'Exponentials', 'Inequalities', 'Systems'][chIdx]}`,
        contents: Array.from({ length: 30 }, (_, cIdx) => {
          const types = ['video', 'text', 'image', 'pdf', 'latex'] as const;
          const type = types[cIdx % 5];
          return {
            id: `content_2_${chIdx}_${cIdx}`,
            title: `Lesson ${cIdx + 1}: Topic ${cIdx + 1}`,
            type,
            url: type === 'video' 
              ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' 
              : type === 'pdf' 
              ? '/sample-document.pdf'
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=800'
              : undefined,
            text: type === 'text' ? `Advanced algebra content for lesson ${cIdx + 1}.` : undefined,
            duration: type === 'video' ? `${12 + (cIdx % 18)} min` : type === 'pdf' ? '15 pages' : undefined,
            practiceExam: {
              id: `pe_2_${chIdx}_${cIdx}`,
              questions: generatePracticeQuestions(`Alg_Ch${chIdx + 1}_L${cIdx + 1}`, 10),
              maxAttempts: 3
            }
          };
        }),
        test: {
          id: `test_ch_2_${chIdx + 1}`,
          title: `Chapter ${chIdx + 1} Test`,
          questions: generateChapterTestQuestions(`Alg_Ch${chIdx + 1}`, 30),
          timeLimit: 45,
          passingScore: 70
        }
      })),
      finalTest: {
        id: 'test_subj_2_final',
        title: 'Advanced Algebra Final Test',
        questions: generateChapterTestQuestions('Algebra_Final', 50),
        timeLimit: 90,
        passingScore: 75
      }
    },
    {
      id: 'subj_3',
      title: 'Geometry & Trigonometry',
      description: 'Study shapes, angles, and trigonometric functions',
      chapters: Array.from({ length: 10 }, (_, chIdx) => ({
        id: `ch_3_${chIdx + 1}`,
        title: `Chapter ${chIdx + 1}: ${['Triangles', 'Circles', 'Angles', 'Sine & Cosine', 'Tangent', 'Identities', 'Proofs', '3D Shapes', 'Coordinate Geo', 'Transformations'][chIdx]}`,
        contents: Array.from({ length: 30 }, (_, cIdx) => {
          const types = ['video', 'text', 'image', 'pdf', 'latex'] as const;
          const type = types[cIdx % 5];
          return {
            id: `content_3_${chIdx}_${cIdx}`,
            title: `Lesson ${cIdx + 1}: Topic ${cIdx + 1}`,
            type,
            url: type === 'video' 
              ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' 
              : type === 'pdf' 
              ? '/sample-document.pdf'
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=800'
              : undefined,
            text: type === 'text' ? `Geometry content for lesson ${cIdx + 1}.` : undefined,
            duration: type === 'video' ? `${15 + (cIdx % 15)} min` : type === 'pdf' ? '15 pages' : undefined,
            practiceExam: {
              id: `pe_3_${chIdx}_${cIdx}`,
              questions: generatePracticeQuestions(`Geo_Ch${chIdx + 1}_L${cIdx + 1}`, 10),
              maxAttempts: 3
            }
          };
        }),
        test: {
          id: `test_ch_3_${chIdx + 1}`,
          title: `Chapter ${chIdx + 1} Test`,
          questions: generateChapterTestQuestions(`Geo_Ch${chIdx + 1}`, 30),
          timeLimit: 45,
          passingScore: 70
        }
      })),
      finalTest: {
        id: 'test_subj_3_final',
        title: 'Geometry & Trigonometry Final Test',
        questions: generateChapterTestQuestions('Geometry_Final', 50),
        timeLimit: 90,
        passingScore: 75
      }
    },
    {
      id: 'subj_4',
      title: 'Statistics & Probability',
      description: 'Learn data analysis, distributions, and probability theory',
      chapters: Array.from({ length: 10 }, (_, chIdx) => ({
        id: `ch_4_${chIdx + 1}`,
        title: `Chapter ${chIdx + 1}: ${['Mean & Median', 'Standard Deviation', 'Distributions', 'Probability', 'Combinations', 'Permutations', 'Bayes Theorem', 'Sampling', 'Hypothesis Testing', 'Regression'][chIdx]}`,
        contents: Array.from({ length: 30 }, (_, cIdx) => {
          const types = ['video', 'text', 'image', 'pdf', 'latex'] as const;
          const type = types[cIdx % 5];
          return {
            id: `content_4_${chIdx}_${cIdx}`,
            title: `Lesson ${cIdx + 1}: Topic ${cIdx + 1}`,
            type,
            url: type === 'video' 
              ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' 
              : type === 'pdf' 
              ? '/sample-document.pdf'
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800'
              : undefined,
            text: type === 'text' ? `Statistics content for lesson ${cIdx + 1}.` : undefined,
            duration: type === 'video' ? `${10 + (cIdx % 25)} min` : type === 'pdf' ? '15 pages' : undefined,
            practiceExam: {
              id: `pe_4_${chIdx}_${cIdx}`,
              questions: generatePracticeQuestions(`Stat_Ch${chIdx + 1}_L${cIdx + 1}`, 10),
              maxAttempts: 3
            }
          };
        }),
        test: {
          id: `test_ch_4_${chIdx + 1}`,
          title: `Chapter ${chIdx + 1} Test`,
          questions: generateChapterTestQuestions(`Stat_Ch${chIdx + 1}`, 30),
          timeLimit: 45,
          passingScore: 70
        }
      })),
      finalTest: {
        id: 'test_subj_4_final',
        title: 'Statistics & Probability Final Test',
        questions: generateChapterTestQuestions('Statistics_Final', 50),
        timeLimit: 90,
        passingScore: 75
      }
    },
    {
      id: 'subj_5',
      title: 'Mathematical Reasoning',
      description: 'Develop logical thinking and problem-solving skills',
      chapters: Array.from({ length: 10 }, (_, chIdx) => ({
        id: `ch_5_${chIdx + 1}`,
        title: `Chapter ${chIdx + 1}: ${['Logic', 'Set Theory', 'Proofs', 'Induction', 'Recursion', 'Graph Theory', 'Number Theory', 'Modular Arithmetic', 'Algorithms', 'Problem Solving'][chIdx]}`,
        contents: Array.from({ length: 30 }, (_, cIdx) => {
          const types = ['video', 'text', 'image', 'pdf', 'latex'] as const;
          const type = types[cIdx % 5];
          return {
            id: `content_5_${chIdx}_${cIdx}`,
            title: `Lesson ${cIdx + 1}: Topic ${cIdx + 1}`,
            type,
            url: type === 'video' 
              ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' 
              : type === 'pdf' 
              ? '/sample-document.pdf'
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1509869175650-a1d97972541a?w=800'
              : undefined,
            text: type === 'text' ? `Reasoning content for lesson ${cIdx + 1}.` : undefined,
            duration: type === 'video' ? `${8 + (cIdx % 22)} min` : type === 'pdf' ? '15 pages' : undefined,
            practiceExam: {
              id: `pe_5_${chIdx}_${cIdx}`,
              questions: generatePracticeQuestions(`Reason_Ch${chIdx + 1}_L${cIdx + 1}`, 10),
              maxAttempts: 3
            }
          };
        }),
        test: {
          id: `test_ch_5_${chIdx + 1}`,
          title: `Chapter ${chIdx + 1} Test`,
          questions: generateChapterTestQuestions(`Reason_Ch${chIdx + 1}`, 30),
          timeLimit: 45,
          passingScore: 70
        }
      })),
      finalTest: {
        id: 'test_subj_5_final',
        title: 'Mathematical Reasoning Final Test',
        questions: generateChapterTestQuestions('Reasoning_Final', 50),
        timeLimit: 90,
        passingScore: 75
      }
    }
  ]
};
