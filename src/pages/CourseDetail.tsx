import { useParams, useNavigate } from 'react-router-dom';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Clock, User, PlayCircle, FileText, Image, FileCode, Upload } from 'lucide-react';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === courseId);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
      
      <Navbar />
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Course Header */}
        <div className="mb-8 animate-fade-in">
          <div className="relative overflow-hidden rounded-xl mb-6 group">
            <img 
              src={course.thumbnail} 
              alt={course.title}
              className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
          </div>
          <div className="flex flex-col lg:flex-row justify-between gap-6 mb-6">
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {course.title}
              </h1>
              <p className="text-muted-foreground mb-6 text-lg">{course.description}</p>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                  <User className="w-5 h-5" />
                  {course.instructor}
                </span>
                <span className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                  <Clock className="w-5 h-5" />
                  {course.duration}
                </span>
                <Badge variant="secondary" className="text-base px-4 py-1">{course.class}</Badge>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
                ₹{course.price}
              </p>
              <div className="flex flex-col gap-3">
                <Button 
                  size="lg" 
                  className="text-lg py-6 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/30"
                  onClick={() => navigate(`/course/${course.id}/learn`)}
                >
                  🚀 Start Learning Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg py-6 hover:scale-105 transition-transform duration-300"
                  onClick={() => navigate(`/payment/${course.id}`)}
                >
                  Enroll & Get Certificate
                </Button>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg">
            <Progress value={0} className="mb-2 h-3" />
            <p className="text-sm font-medium">0% Complete - Start your learning journey!</p>
          </div>
        </div>

        {/* Course Content */}
        <div className="grid gap-6">
          <Card className="animate-scale-in border-2 hover:border-primary/30 transition-colors duration-500">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardTitle className="text-2xl">📚 Course Content</CardTitle>
              <CardDescription>Complete all subjects to get your certificate</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {course.subjects.length === 0 ? (
                <p className="text-muted-foreground">No subjects available yet</p>
              ) : (
                <Accordion type="single" collapsible className="w-full">
                  {course.subjects.map((subject, subjectIdx) => (
                    <AccordionItem 
                      key={subject.id} 
                      value={subject.id}
                      className="border-l-4 border-primary/20 hover:border-primary transition-colors duration-300 pl-4 mb-4"
                    >
                      <AccordionTrigger className="text-lg font-semibold hover:text-primary transition-colors duration-300">
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge 
                            variant="outline" 
                            className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0 flex-shrink-0"
                          >
                            Subject {subjectIdx + 1}
                          </Badge>
                          <span className="break-words">{subject.title}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="animate-fade-in">
                        <p className="text-sm text-muted-foreground mb-4 pl-2">{subject.description}</p>
                        <Accordion type="single" collapsible className="w-full">
                          {subject.chapters.map((chapter, chapterIdx) => (
                            <AccordionItem 
                              key={chapter.id} 
                              value={chapter.id}
                              className="border-l-2 border-accent/30 hover:border-accent transition-colors duration-300 pl-3 ml-2"
                            >
                              <AccordionTrigger className="font-medium hover:text-accent transition-colors duration-300">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge variant="secondary" className="text-xs flex-shrink-0">
                                    Chapter {chapterIdx + 1}
                                  </Badge>
                                  <span className="break-words">{chapter.title}</span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="animate-fade-in">
                                <div className="space-y-2 ml-4">
                                  {chapter.contents.map((content, contentIdx) => (
                                    <Button
                                      key={content.id}
                                      variant="ghost"
                                      className="w-full justify-start hover:bg-primary/10 hover:scale-105 transition-all duration-300 group"
                                      onClick={() => navigate(`/course/${courseId}/content/${content.id}`)}
                                    >
                                      <span className="group-hover:scale-110 transition-transform duration-300">
                                        {getContentIcon(content.type)}
                                      </span>
                                      <span className="ml-2">{contentIdx + 1}. {content.title}</span>
                                      {content.duration && (
                                        <span className="ml-auto text-xs text-muted-foreground">
                                          {content.duration}
                                        </span>
                                      )}
                                    </Button>
                                  ))}
                                  {chapter.test && (
                                    <Button
                                      variant="outline"
                                      className="w-full justify-start border-primary/50 mt-2 hover:bg-primary/10 hover:scale-105 transition-all duration-300 hover:border-primary"
                                      onClick={() => navigate(`/course/${courseId}/test/${chapter.test.id}`)}
                                    >
                                      <BookOpen className="w-4 h-4" />
                                      <span className="ml-2">🎯 {chapter.test.title}</span>
                                      <Badge variant="secondary" className="ml-auto">
                                        {chapter.test.timeLimit} min
                                      </Badge>
                                    </Button>
                                  )}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                        {subject.finalTest && (
                          <Button
                            variant="default"
                            className="w-full mt-4 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/30"
                            onClick={() => navigate(`/course/${courseId}/test/${subject.finalTest.id}`)}
                          >
                            <BookOpen className="w-4 h-4 mr-2" />
                            🏆 {subject.finalTest.title}
                          </Button>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </Card>

          {course.type === 'teacher-training' && (
            <Card className="border-primary/30">
              <CardHeader>
                <CardTitle>📝 Submit Assessment</CardTitle>
                <CardDescription>Upload your teaching materials and assignments for evaluation</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => navigate(`/teacher-training/${courseId}`)}
                  className="w-full"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Go to Assessment Submission
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Discussion Forum</CardTitle>
              <CardDescription>Ask questions and discuss with other students</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => navigate(`/course/${courseId}/discussions`)}>
                View Discussions
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
