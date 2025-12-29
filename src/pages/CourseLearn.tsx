import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen, PlayCircle, FileText, Image, FileCode, Trophy, CheckCircle, Lock, X, Sparkles, Download } from 'lucide-react';
import { Content, Chapter, Subject } from '@/types/lms';
import JourneyMap from '@/components/JourneyMap';
import GamificationPanel from '@/components/GamificationPanel';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function CourseLearn() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === courseId);
  const [selectedContent, setSelectedContent] = useState<{
    content?: Content;
    test?: { id: string; title: string; type: 'chapter' | 'subject' | 'final' };
    subject: Subject;
    chapter?: Chapter;
  } | null>(null);
  const [showGamification, setShowGamification] = useState(true);
  const [journeyOpen, setJourneyOpen] = useState(false);

  // Mock completion tracking - in real app this would come from backend
  const [completedContents, setCompletedContents] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(`course_${courseId}_completed_contents`);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [completedPracticeExams, setCompletedPracticeExams] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(`course_${courseId}_completed_practices`);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  
  const markContentComplete = (contentId: string) => {
    const newSet = new Set([...completedContents, contentId]);
    setCompletedContents(newSet);
    localStorage.setItem(`course_${courseId}_completed_contents`, JSON.stringify([...newSet]));
  };
  
  const markPracticeComplete = (practiceId: string) => {
    const newSet = new Set([...completedPracticeExams, practiceId]);
    setCompletedPracticeExams(newSet);
    localStorage.setItem(`course_${courseId}_completed_practices`, JSON.stringify([...newSet]));
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Course not found</p>
        </div>
      </div>
    );
  }

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-4 h-4" />;
      case 'text': return <FileText className="w-4 h-4" />;
      case 'image': return <Image className="w-4 h-4" />;
      case 'pdf': return <FileText className="w-4 h-4" />;
      case 'latex': return <FileCode className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const handleContentClick = (content: Content, subject: Subject, chapter: Chapter) => {
    setSelectedContent({ content, subject, chapter });
  };

  const handleTestClick = (test: { id: string; title: string; type: 'chapter' | 'subject' | 'final' }, subject: Subject, chapter?: Chapter) => {
    setSelectedContent({ test, subject, chapter });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <Navbar />
      
      <div className="flex flex-col lg:flex-row h-auto lg:h-[calc(100vh-64px)] relative z-10">
        {/* Desktop Left Sidebar - Interactive Journey Map */}
        <div className="hidden lg:block w-96 border-r bg-gradient-to-b from-primary/5 via-accent/5 to-background backdrop-blur-sm">
          <div className="p-4 border-b bg-gradient-to-r from-primary/10 to-accent/10">
            <h2 className="font-bold text-lg mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {course.title}
            </h2>
            <div className="relative">
              <Progress value={15} className="mb-2 h-3" />
              <div className="absolute top-0 left-0 h-3 w-[15%] bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-primary">15% Complete</p>
              <p className="text-xs text-muted-foreground">🎯 Keep going!</p>
            </div>
          </div>

          <JourneyMap 
            course={course} 
            onContentClick={handleContentClick}
            onTestClick={handleTestClick}
            onPracticeClick={(content, subject, chapter) => {
              navigate(`/course/${courseId}/practice/${content.practiceExam!.id}`, {
                state: { content, subject, chapter }
              });
            }}
            selectedContentId={selectedContent?.content?.id}
            completedContents={completedContents}
            completedPracticeExams={completedPracticeExams}
          />
        </div>

        {/* Right Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-8">
            {/* Main Content */}
            <div className="flex-1">
              {!selectedContent ? (
                <div className="h-full flex items-center justify-center">
                  <Card className="max-w-md animate-fade-in hover:scale-105 transition-all duration-300">
                    <CardContent className="pt-6 text-center">
                      <BookOpen className="w-16 h-16 mx-auto mb-4 text-primary animate-bounce" />
                      <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Welcome to {course.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Select a lesson from the sidebar to begin your learning journey 🚀
                      </p>
                      <Badge variant="secondary" className="mb-2 bg-gradient-to-r from-primary/20 to-accent/20">
                        {course.subjects.length} Subjects
                      </Badge>
                    </CardContent>
                  </Card>
                </div>
              ) : selectedContent.test ? (
                <div className="p-4 lg:p-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-6">
                    <Trophy className="w-12 h-12 text-primary" />
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{selectedContent.test.title}</h2>
                      <p className="text-muted-foreground">
                        {selectedContent.test.type === 'chapter' && `Chapter Test - ${selectedContent.chapter?.title}`}
                        {selectedContent.test.type === 'subject' && `Subject Final Test - ${selectedContent.subject.title}`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <Badge variant="outline">
                        {selectedContent.test.type === 'chapter' ? '30 Questions' : '50 Questions'}
                      </Badge>
                      <Badge variant="outline">
                        {selectedContent.test.type === 'chapter' ? '45 min' : '90 min'}
                      </Badge>
                      <Badge variant="outline">Pass: 70%</Badge>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      Complete this test to earn your {selectedContent.test.type} badge and unlock the next section.
                    </p>

                    <Button 
                      size="lg"
                      onClick={() => navigate(`/course/${courseId}/test/${selectedContent.test!.id}`)}
                    >
                      Start Test
                    </Button>
                  </div>
                </CardContent>
                  </Card>
                </div>
              ) : selectedContent.content ? (
                <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Link to={`/course/${courseId}`} className="hover:text-primary transition-colors">
                      {course.title}
                    </Link>
                    <span>›</span>
                    <span className="hover:text-primary transition-colors cursor-default">{selectedContent.subject.title}</span>
                    <span>›</span>
                    <span className="hover:text-primary transition-colors cursor-default">{selectedContent.chapter?.title}</span>
                  </div>
                  <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent animate-fade-in">
                    {selectedContent.content.title}
                  </h1>
                  <div className="flex gap-2 items-center">
                    <Badge variant="outline" className="animate-scale-in">
                      {selectedContent.content.type}
                    </Badge>
                    {selectedContent.content.duration && (
                      <Badge variant="outline" className="animate-scale-in">
                        ⏱️ {selectedContent.content.duration}
                      </Badge>
                    )}
                    {completedContents.has(selectedContent.content.id) && (
                      <Badge className="bg-green-500 animate-bounce">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </div>

                <Card className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                  <CardContent className="pt-6">
                    {selectedContent.content.type === 'video' && (
                      <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
                        <video 
                          controls 
                          className="w-full h-full"
                          src={selectedContent.content.url}
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    )}
                    
                    {selectedContent.content.type === 'text' && (
                      <div className="prose dark:prose-invert max-w-none p-6 bg-gradient-to-br from-accent/5 to-transparent rounded-lg">
                        <p className="text-lg leading-relaxed">{selectedContent.content.text}</p>
                      </div>
                    )}

                    {selectedContent.content.type === 'image' && (
                      <div className="rounded-lg overflow-hidden mb-4">
                        <img 
                          src={selectedContent.content.url} 
                          alt={selectedContent.content.title}
                          className="w-full h-auto"
                        />
                      </div>
                    )}

                    {(selectedContent.content.type === 'pdf' || selectedContent.content.type === 'latex') && (
                      <div className="w-full bg-muted rounded-lg overflow-hidden mb-4 border-2">
                        <div className="bg-background/95 p-2 border-b flex justify-between items-center">
                          <span className="text-sm font-medium">PDF Document - {selectedContent.content.duration}</span>
                          <a 
                            href={selectedContent.content.url} 
                            download
                            className="text-xs text-primary hover:underline flex items-center gap-1"
                          >
                            <Download className="w-3 h-3" />
                            Download PDF
                          </a>
                        </div>
                        <object 
                          data={selectedContent.content.url}
                          type="application/pdf"
                          className="w-full h-[700px]"
                        >
                          <iframe 
                            src={`${selectedContent.content.url}#view=FitH`}
                            className="w-full h-[700px]"
                            title="PDF Viewer"
                          >
                            <p className="p-4">
                              Unable to display PDF. 
                              <a href={selectedContent.content.url} target="_blank" rel="noopener noreferrer" className="text-primary underline ml-1">
                                Click here to download
                              </a>
                            </p>
                          </iframe>
                        </object>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex gap-4">
                  <Button
                    onClick={() => markContentComplete(selectedContent.content!.id)}
                    disabled={completedContents.has(selectedContent.content!.id)}
                    variant={completedContents.has(selectedContent.content!.id) ? "outline" : "default"}
                    className={`${
                      completedContents.has(selectedContent.content!.id)
                        ? 'hover:scale-105 transition-transform duration-300'
                        : 'bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/30'
                    }`}
                    size="lg"
                  >
                    {completedContents.has(selectedContent.content!.id) ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        ✓ Completed
                      </>
                    ) : (
                      <>
                        ✅ Mark as Complete
                      </>
                    )}
                  </Button>
                </div>

                {selectedContent.content.practiceExam && (
                  <Card className={`border-2 transition-all duration-300 hover:shadow-xl ${
                    completedPracticeExams.has(selectedContent.content.practiceExam.id)
                      ? 'border-green-500/50 bg-gradient-to-br from-green-500/5 to-green-600/5 hover:shadow-green-500/20'
                      : 'border-primary/50 bg-gradient-to-br from-primary/5 to-purple-500/5 hover:shadow-primary/20'
                  }`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            {completedPracticeExams.has(selectedContent.content.practiceExam.id) ? (
                              <CheckCircle className="w-6 h-6 text-green-600 animate-bounce" />
                            ) : (
                              <CheckCircle className="w-6 h-6 text-primary" />
                            )}
                            Practice Questions
                          </h3>
                          <p className="text-muted-foreground">
                            {completedPracticeExams.has(selectedContent.content.practiceExam.id) 
                              ? '🎉 Practice completed! You can review anytime.' 
                              : `Test your understanding with ${selectedContent.content.practiceExam.questions.length} practice questions`
                            }
                          </p>
                        </div>
                        {completedPracticeExams.has(selectedContent.content.practiceExam.id) && (
                          <Badge className="bg-green-500 animate-pulse">
                            <Trophy className="w-3 h-3 mr-1" />
                            Completed
                          </Badge>
                        )}
                      </div>
                      <Button
                        onClick={() => {
                          navigate(`/course/${courseId}/practice/${selectedContent.content!.practiceExam!.id}`, {
                            state: { content: selectedContent.content, subject: selectedContent.subject, chapter: selectedContent.chapter }
                          });
                        }}
                        variant={completedPracticeExams.has(selectedContent.content.practiceExam.id) ? "outline" : "default"}
                        size="lg"
                        className={`${
                          !completedPracticeExams.has(selectedContent.content.practiceExam.id)
                            ? 'bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90'
                            : ''
                        }`}
                      >
                        {completedPracticeExams.has(selectedContent.content.practiceExam.id) 
                          ? '📚 Review Practice Questions' 
                          : '🚀 Start Practice Exam'
                        }
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
              ) : null}
            </div>

            {/* Gamification Sidebar - Desktop with close button */}
            {showGamification && (
              <div className="hidden lg:block lg:w-80 relative animate-slide-in-right">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 z-10 hover:bg-destructive/10"
                  onClick={() => setShowGamification(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
                <div className="sticky top-8">
                  <GamificationPanel 
                    xp={3750}
                    level={7}
                    streak={12}
                    badges={['First Steps', 'Quick Learner', 'Week Warrior', 'Chapter Master', 'Test Ace', 'Discussion Star']}
                  />
                </div>
              </div>
            )}
            
            {/* Toggle button when gamification panel is closed - Desktop only */}
            {!showGamification && (
              <Button
                className="hidden lg:flex fixed right-4 top-20 z-50 bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90 shadow-lg animate-bounce"
                onClick={() => setShowGamification(true)}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Show Stats
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Journey Map Button */}
      <Sheet open={journeyOpen} onOpenChange={setJourneyOpen}>
        <SheetTrigger asChild>
          <Button
            className="lg:hidden fixed bottom-20 left-6 z-50 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-xl animate-bounce px-6"
            onClick={() => setJourneyOpen(true)}
          >
            <BookOpen className="h-5 w-5 mr-2" />
            Journey Map
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[90vw] max-w-md p-0">
          <div className="p-4 border-b bg-gradient-to-r from-primary/10 to-accent/10">
            <h2 className="font-bold text-lg mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {course.title}
            </h2>
            <div className="relative">
              <Progress value={15} className="mb-2 h-3" />
              <div className="absolute top-0 left-0 h-3 w-[15%] bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-primary">15% Complete</p>
              <p className="text-xs text-muted-foreground">🎯 Keep going!</p>
            </div>
          </div>
            <JourneyMap 
              course={course} 
              onContentClick={(content, subject, chapter) => {
                handleContentClick(content, subject, chapter);
                setJourneyOpen(false);
              }}
              onTestClick={(test, subject, chapter) => {
                handleTestClick(test, subject, chapter);
                setJourneyOpen(false);
              }}
              onPracticeClick={(content, subject, chapter) => {
                navigate(`/course/${courseId}/practice/${content.practiceExam!.id}`, {
                  state: { content, subject, chapter }
                });
                setJourneyOpen(false);
              }}
              selectedContentId={selectedContent?.content?.id}
              completedContents={completedContents}
              completedPracticeExams={completedPracticeExams}
            />
        </SheetContent>
      </Sheet>

      {/* Mobile Gamification Button */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            className="lg:hidden fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90 shadow-xl animate-pulse p-0"
          >
            <Sparkles className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[85vh]">
          <ScrollArea className="h-full">
            <GamificationPanel 
              xp={3750}
              level={7}
              streak={12}
              badges={['First Steps', 'Quick Learner', 'Week Warrior', 'Chapter Master', 'Test Ace', 'Discussion Star']}
            />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  );
}
