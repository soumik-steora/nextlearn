import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Trophy, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function PracticeExamPage() {
  const { courseId, practiceId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { content, subject, chapter } = location.state || {};
  
  const course = mockCourses.find(c => c.id === courseId);
  const practiceExam = content?.practiceExam;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [showResults, setShowResults] = useState(false);
  const [checkedAnswers, setCheckedAnswers] = useState<Record<string, boolean>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Check if practice is already completed
    const saved = localStorage.getItem(`course_${courseId}_completed_practices`);
    if (saved && practiceExam) {
      const completed = new Set(JSON.parse(saved));
      setIsCompleted(completed.has(practiceExam.id));
    }
  }, [courseId, practiceExam]);

  const handleFinishPractice = () => {
    if (!practiceExam) return;
    
    // Calculate score
    let correct = 0;
    practiceExam.questions.forEach(q => {
      const userAnswer = answers[q.id];
      if (q.type === 'multiple') {
        const correctSet = new Set(q.correctAnswer as string[]);
        const userSet = new Set(userAnswer as string[]);
        if (correctSet.size === userSet.size && [...correctSet].every(item => userSet.has(item))) {
          correct++;
        }
      } else {
        if (userAnswer === q.correctAnswer) {
          correct++;
        }
      }
    });

    const score = (correct / practiceExam.questions.length) * 100;
    
    // Mark as complete
    const saved = localStorage.getItem(`course_${courseId}_completed_practices`);
    const completed = saved ? new Set(JSON.parse(saved)) : new Set();
    completed.add(practiceExam.id);
    localStorage.setItem(`course_${courseId}_completed_practices`, JSON.stringify([...completed]));
    
    setIsCompleted(true);
    setShowResults(true);
  };

  if (!course || !practiceExam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Practice exam not found</p>
        </div>
      </div>
    );
  }

  const question = practiceExam.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / practiceExam.questions.length) * 100;

  const handleAnswerChange = (value: string | string[]) => {
    setAnswers(prev => ({ ...prev, [question.id]: value }));
    setCheckedAnswers(prev => ({ ...prev, [question.id]: false }));
  };

  const checkAnswer = () => {
    const userAnswer = answers[question.id];
    let isCorrect = false;

    if (question.type === 'multiple') {
      const correctSet = new Set(question.correctAnswer as string[]);
      const userSet = new Set(userAnswer as string[]);
      isCorrect = correctSet.size === userSet.size && 
        [...correctSet].every(item => userSet.has(item));
    } else {
      isCorrect = userAnswer === question.correctAnswer;
    }

    setCheckedAnswers(prev => ({ ...prev, [question.id]: true }));
    return isCorrect;
  };

  const isAnswerCorrect = () => {
    const userAnswer = answers[question.id];
    if (question.type === 'multiple') {
      const correctSet = new Set(question.correctAnswer as string[]);
      const userSet = new Set(userAnswer as string[]);
      return correctSet.size === userSet.size && 
        [...correctSet].every(item => userSet.has(item));
    }
    return userAnswer === question.correctAnswer;
  };

  const handleNext = () => {
    if (currentQuestion < practiceExam.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar */}
        <div className="hidden md:block w-80 border-r bg-card/50 backdrop-blur-sm overflow-auto">
          <div className="p-4 border-b space-y-3">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate(`/course/${courseId}/learn`)}
              className="w-full justify-start"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Button>
            
            <div>
              <h2 className="font-bold text-sm mb-2">{course?.title}</h2>
              <div className="flex items-center gap-2">
                {isCompleted ? (
                  <Badge className="bg-green-500">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                ) : (
                  <Badge variant="outline">In Progress</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="p-4">
            <h3 className="text-sm font-semibold mb-3">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              {practiceExam.questions.map((q, idx) => {
                const isAnswered = !!answers[q.id];
                const isCurrent = idx === currentQuestion;
                const isChecked = checkedAnswers[q.id];
                
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                      isCurrent 
                        ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2' 
                        : isChecked
                        ? 'bg-green-500/20 text-green-600 border border-green-500/50'
                        : isAnswered 
                        ? 'bg-accent text-accent-foreground' 
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {showResults && (
              <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <h4 className="font-semibold">Practice Complete!</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  You've finished all questions. Great job! 🎉
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold">{content.title} - Practice</h1>
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {practiceExam.questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {question.type === 'single' && question.options && (
              <RadioGroup
                value={answers[question.id] as string}
                onValueChange={handleAnswerChange}
              >
                {question.options.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={option} />
                    <Label htmlFor={option} className="cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {question.type === 'multiple' && question.options && (
              <div className="space-y-2">
                {question.options.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={(answers[question.id] as string[] || []).includes(option)}
                      onCheckedChange={(checked) => {
                        const current = (answers[question.id] as string[]) || [];
                        handleAnswerChange(
                          checked
                            ? [...current, option]
                            : current.filter(item => item !== option)
                        );
                      }}
                    />
                    <Label htmlFor={option} className="cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            )}

            {question.type === 'fill' && (
              <Input
                placeholder="Type your answer..."
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
            )}

            {checkedAnswers[question.id] && (
              <div className={`p-4 rounded-lg flex items-center gap-2 ${
                isAnswerCorrect() ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
              }`}>
                {isAnswerCorrect() ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium">
                      Incorrect. Correct answer: {
                        Array.isArray(question.correctAnswer)
                          ? question.correctAnswer.join(', ')
                          : question.correctAnswer
                      }
                    </span>
                  </>
                )}
              </div>
            )}

            <div className="flex justify-between items-center pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>

              <div className="flex gap-2">
                {!checkedAnswers[question.id] && answers[question.id] && (
                  <Button variant="secondary" onClick={checkAnswer}>
                    Check Answer
                  </Button>
                )}
                
                {currentQuestion < practiceExam.questions.length - 1 ? (
                  <Button onClick={handleNext}>Next</Button>
                ) : !isCompleted ? (
                  <Button onClick={handleFinishPractice} className="bg-green-600 hover:bg-green-700">
                    <Trophy className="w-4 h-4 mr-2" />
                    Finish Practice
                  </Button>
                ) : (
                  <Button onClick={() => navigate(`/course/${courseId}/learn`)}>
                    Back to Course
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        </div>

        {/* Mobile Question Navigator */}
        <Sheet>
          <SheetTrigger asChild>
            <Button className="md:hidden fixed bottom-6 right-6 z-50 shadow-lg">
              Questions
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[70vh]">
            <div className="p-4">
              <h3 className="text-sm font-semibold mb-3">Questions</h3>
              <div className="grid grid-cols-5 gap-2">
                {practiceExam.questions.map((q, idx) => {
                  const isAnswered = !!answers[q.id];
                  const isCurrent = idx === currentQuestion;
                  const isChecked = checkedAnswers[q.id];
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestion(idx)}
                      className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                        isCurrent 
                          ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2' 
                          : isChecked
                          ? 'bg-green-500/20 text-green-600 border border-green-500/50'
                          : isAnswered 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
    </div>
  );
}
