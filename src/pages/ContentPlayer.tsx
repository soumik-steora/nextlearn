import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PracticeExam from '@/components/PracticeExam';

export default function ContentPlayer() {
  const { courseId, contentId } = useParams();
  const navigate = useNavigate();
  const [showPractice, setShowPractice] = useState(false);

  const course = mockCourses.find(c => c.id === courseId);
  let content = null;
  let subject = null;
  let chapter = null;

  if (course) {
    for (const sub of course.subjects) {
      for (const chap of sub.chapters) {
        const foundContent = chap.contents.find(c => c.id === contentId);
        if (foundContent) {
          content = foundContent;
          subject = sub;
          chapter = chap;
          break;
        }
      }
      if (content) break;
    }
  }

  if (!course || !content) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Content not found</p>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    if (content?.practiceExam) {
      setShowPractice(true);
    } else {
      navigate(`/course/${courseId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          className="mb-4"
          onClick={() => navigate(`/course/${courseId}`)}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Course
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{content.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {content.type === 'video' && (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Video Player: {content.url}</p>
                  </div>
                )}
                {content.type === 'text' && (
                  <div className="prose dark:prose-invert max-w-none">
                    <p>{content.text}</p>
                  </div>
                )}
                {content.type === 'image' && (
                  <img src={content.url} alt={content.title} className="w-full rounded-lg" />
                )}
                {content.type === 'pdf' && (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">PDF Viewer: {content.url}</p>
                  </div>
                )}
                {content.type === 'latex' && (
                  <div className="prose dark:prose-invert max-w-none bg-muted p-6 rounded-lg">
                    <p className="font-mono">{content.text}</p>
                  </div>
                )}

                <div className="mt-6 flex justify-between">
                  <Button variant="outline">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <Button onClick={handleComplete}>
                    {content.practiceExam ? 'Start Practice' : 'Next'}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {showPractice && content.practiceExam && (
              <div className="mt-6">
                <PracticeExam 
                  exam={content.practiceExam}
                  onComplete={() => navigate(`/course/${courseId}`)}
                />
              </div>
            )}
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={33} className="mb-2" />
                <p className="text-sm text-muted-foreground">33% Complete</p>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Course Navigation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">{subject?.title}</p>
                <p className="text-sm font-medium">{chapter?.title}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
