import { useState, useEffect } from 'react';
import { PracticeExam as PracticeExamType, QuestionAttempt } from '@/types/lms';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

interface PracticeExamProps {
  exam: PracticeExamType;
  onComplete: () => void;
}

export default function PracticeExam({ exam, onComplete }: PracticeExamProps) {
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [questionStartTimes, setQuestionStartTimes] = useState<Record<string, number>>({});
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [attemptsUsed, setAttemptsUsed] = useState(0);

  // Load attempts from localStorage
  useEffect(() => {
    const storedAttempts = localStorage.getItem(`exam_${exam.id}_attempts`);
    if (storedAttempts) {
      setAttemptsUsed(parseInt(storedAttempts));
    }
  }, [exam.id]);

  // Track time for each question
  useEffect(() => {
    const activeQuestionId = Object.keys(questionStartTimes).find(
      id => questionStartTimes[id] && !questionTimes[id]
    );
    
    if (activeQuestionId && !submitted) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - questionStartTimes[activeQuestionId]) / 1000);
        setQuestionTimes(prev => ({ ...prev, [activeQuestionId]: elapsed }));
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [questionStartTimes, questionTimes, submitted]);

  const handleInteraction = (questionId: string) => {
    if (!questionStartTimes[questionId]) {
      setQuestionStartTimes(prev => ({ ...prev, [questionId]: Date.now() }));
    }
    setCurrentQuestionId(questionId);
  };

  const handleSubmit = () => {
    const newAttemptsUsed = attemptsUsed + 1;
    setAttemptsUsed(newAttemptsUsed);
    localStorage.setItem(`exam_${exam.id}_attempts`, newAttemptsUsed.toString());
    
    // Store time data for each question
    const questionAttempts: QuestionAttempt[] = exam.questions.map(q => ({
      questionId: q.id,
      timeSpent: questionTimes[q.id] || 0,
      correct: checkAnswer(q.id, q.correctAnswer)
    }));
    
    localStorage.setItem(`exam_${exam.id}_attempts_data`, JSON.stringify(questionAttempts));
    setSubmitted(true);
  };

  const checkAnswer = (questionId: string, correctAnswer: string | string[]) => {
    const userAnswer = answers[questionId];
    if (Array.isArray(correctAnswer) && Array.isArray(userAnswer)) {
      return JSON.stringify(userAnswer.sort()) === JSON.stringify(correctAnswer.sort());
    }
    return userAnswer === correctAnswer;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'hard':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return '';
    }
  };

  const remainingAttempts = exam.maxAttempts - attemptsUsed;
  const canAttempt = remainingAttempts > 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Practice Questions</CardTitle>
          <div className="flex items-center gap-3">
            <Badge variant={remainingAttempts > 0 ? 'default' : 'destructive'}>
              {remainingAttempts} / {exam.maxAttempts} attempts left
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!canAttempt && !submitted ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              You have used all {exam.maxAttempts} attempts for this practice exam. Please try another lesson.
            </AlertDescription>
          </Alert>
        ) : null}
        {exam.questions.map((question, idx) => {
          const isCorrect = submitted ? checkAnswer(question.id, question.correctAnswer) : null;

          return (
            <div key={question.id} className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-medium">
                      {idx + 1}. {question.question}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getDifficultyColor(question.difficulty)}>
                      {question.difficulty}
                    </Badge>
                    {questionTimes[question.id] !== undefined && (
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {questionTimes[question.id]}s
                      </Badge>
                    )}
                  </div>
                </div>
                {submitted && (
                  isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-destructive shrink-0" />
                  )
                )}
              </div>

              {question.type === 'single' && question.options && (
                <RadioGroup
                  value={answers[question.id] as string}
                  onValueChange={(value) => {
                    handleInteraction(question.id);
                    setAnswers({ ...answers, [question.id]: value });
                  }}
                  disabled={submitted || !canAttempt}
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
                          handleInteraction(question.id);
                          const current = (answers[question.id] as string[]) || [];
                          const updated = checked
                            ? [...current, option]
                            : current.filter(o => o !== option);
                          setAnswers({ ...answers, [question.id]: updated });
                        }}
                        disabled={submitted || !canAttempt}
                      />
                      <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                    </div>
                  ))}
                </div>
              )}

              {question.type === 'fill' && (
                <Input
                  value={answers[question.id] as string || ''}
                  onChange={(e) => {
                    handleInteraction(question.id);
                    setAnswers({ ...answers, [question.id]: e.target.value });
                  }}
                  onFocus={() => handleInteraction(question.id)}
                  placeholder="Your answer"
                  disabled={submitted || !canAttempt}
                />
              )}

              {submitted && !isCorrect && (
                <p className="text-sm text-muted-foreground">
                  Correct answer: {Array.isArray(question.correctAnswer) 
                    ? question.correctAnswer.join(', ') 
                    : question.correctAnswer}
                </p>
              )}
            </div>
          );
        })}

        <div className="flex gap-3">
          {!submitted ? (
            <Button onClick={handleSubmit} className="w-full" disabled={!canAttempt}>
              Submit Answers
            </Button>
          ) : (
            <Button onClick={onComplete} className="w-full">
              Continue
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
