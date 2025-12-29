import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, Download } from 'lucide-react';

export default function TestResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { testId } = useParams();
  const { score, passed, answers, test } = location.state || {};

  if (!test) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">No test data available</p>
        </div>
      </div>
    );
  }

  const handleDownloadReport = () => {
    // Mock download functionality
    alert('Report download functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-center">Test Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              {passed ? (
                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
              ) : (
                <XCircle className="w-20 h-20 text-destructive mx-auto mb-4" />
              )}
              <h2 className="text-4xl font-bold mb-2">{score.toFixed(1)}%</h2>
              <p className="text-xl text-muted-foreground mb-4">
                {passed ? 'Congratulations! You passed!' : 'You need to retake this test'}
              </p>
              <p className="text-sm text-muted-foreground">
                Passing score: {test.passingScore}%
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Your Score</p>
              <Progress value={score} className="h-3" />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Answer Review</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {test.questions.map((question: any, idx: number) => {
                  const userAnswer = answers[question.id];
                  const isCorrect = Array.isArray(question.correctAnswer)
                    ? JSON.stringify(userAnswer?.sort()) === JSON.stringify(question.correctAnswer.sort())
                    : userAnswer === question.correctAnswer;

                  return (
                    <div key={question.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-medium">
                          {idx + 1}. {question.question}
                        </p>
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive shrink-0" />
                        )}
                      </div>
                      <div className="text-sm space-y-1">
                        <p>
                          <span className="text-muted-foreground">Your answer: </span>
                          {Array.isArray(userAnswer) ? userAnswer.join(', ') : userAnswer || 'No answer'}
                        </p>
                        {!isCorrect && (
                          <p className="text-green-600">
                            <span className="text-muted-foreground">Correct answer: </span>
                            {Array.isArray(question.correctAnswer) 
                              ? question.correctAnswer.join(', ') 
                              : question.correctAnswer}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={handleDownloadReport} variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              <Button onClick={() => navigate(-2)} className="flex-1">
                Back to Course
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
