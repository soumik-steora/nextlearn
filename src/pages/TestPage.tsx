import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { mockCourses } from '@/data/mockData';
import { Test } from '@/types/lms';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Clock } from 'lucide-react';

export default function TestPage() {
  const { courseId, testId } = useParams();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [test, setTest] = useState<Test | null>(null);

  useEffect(() => {
    const course = mockCourses.find(c => c.id === courseId);
    if (!course) return;

    let foundTest: Test | null = null;
    for (const subject of course.subjects) {
      if (subject.finalTest?.id === testId) {
        foundTest = subject.finalTest;
        break;
      }
      for (const chapter of subject.chapters) {
        if (chapter.test?.id === testId) {
          foundTest = chapter.test;
          break;
        }
      }
      if (foundTest) break;
    }
    
    if (foundTest) {
      setTest(foundTest);
      setTimeLeft((foundTest.timeLimit || 30) * 60);
    }
  }, [courseId, testId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSubmit = () => {
    if (!test) return;
    
    let correct = 0;
    test.questions.forEach(question => {
      const userAnswer = answers[question.id];
      if (Array.isArray(question.correctAnswer) && Array.isArray(userAnswer)) {
        if (JSON.stringify(userAnswer.sort()) === JSON.stringify(question.correctAnswer.sort())) {
          correct++;
        }
      } else {
        if (userAnswer === question.correctAnswer) {
          correct++;
        }
      }
    });

    const score = (correct / test.questions.length) * 100;
    navigate(`/test-result/${testId}`, { 
      state: { 
        score, 
        passed: score >= test.passingScore,
        answers,
        test 
      } 
    });
  };

  if (!test) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Test not found</p>
        </div>
      </div>
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const course = mockCourses.find(c => c.id === courseId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar */}
        <div className="hidden md:block w-80 border-r bg-card/50 backdrop-blur-sm overflow-auto">
          <div className="p-4 border-b">
            <h2 className="font-bold text-lg mb-2">{course?.title}</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate(`/course/${courseId}/learn`)}
              className="w-full"
            >
              ← Back to Course
            </Button>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{test.title}</CardTitle>
              <div className="flex items-center gap-2 text-primary">
                <Clock className="w-5 h-5" />
                <span className="text-xl font-bold">
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </span>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-6">
            {test.questions.map((question, idx) => (
              <div key={question.id} className="space-y-3 p-4 border rounded-lg">
                <p className="font-medium">
                  {idx + 1}. {question.question}
                </p>

                {question.type === 'single' && question.options && (
                  <RadioGroup
                    value={answers[question.id] as string}
                    onValueChange={(value) => setAnswers({ ...answers, [question.id]: value })}
                  >
                    {question.options.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                        <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {question.type === 'multiple' && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${question.id}-${option}`}
                          checked={(answers[question.id] as string[] || []).includes(option)}
                          onCheckedChange={(checked) => {
                            const current = (answers[question.id] as string[]) || [];
                            const updated = checked
                              ? [...current, option]
                              : current.filter(o => o !== option);
                            setAnswers({ ...answers, [question.id]: updated });
                          }}
                        />
                        <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                      </div>
                    ))}
                  </div>
                )}

                {question.type === 'fill' && (
                  <Input
                    value={answers[question.id] as string || ''}
                    onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                    placeholder="Your answer"
                  />
                )}
              </div>
            ))}

            <Button onClick={handleSubmit} className="w-full" size="lg">
              Submit Test
            </Button>
          </CardContent>
        </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
