import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Award, ArrowLeft, Plus, X, Save, Clock,
  Target, BookOpen, Layers, Trophy, Search
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AdminExamCreator() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');

  const [examData, setExamData] = useState({
    title: '',
    type: '' as 'practice' | 'chapter' | 'subject' | 'course' | 'content',
    courseId: '',
    subjectId: '',
    chapterId: '',
    contentId: '',
    timeLimit: '',
    passingScore: '',
    maxAttempts: '',
    selectedQuestions: [] as string[],
  });

  const mockQuestions = [
    {
      id: 'q1',
      question: 'What is the derivative of x²?',
      type: 'single',
      difficulty: 'easy',
      subject: 'Calculus',
    },
    {
      id: 'q2',
      question: 'Select all prime numbers:',
      type: 'multiple',
      difficulty: 'medium',
      subject: 'Number Theory',
    },
    {
      id: 'q3',
      question: 'Solve for x: 2x + 5 = 15',
      type: 'fill',
      difficulty: 'easy',
      subject: 'Algebra',
    },
    {
      id: 'q4',
      question: 'What is the Pythagorean theorem?',
      type: 'single',
      difficulty: 'medium',
      subject: 'Geometry',
    },
    {
      id: 'q5',
      question: 'Find the integral of 2x',
      type: 'single',
      difficulty: 'hard',
      subject: 'Calculus',
    },
  ];

  const filteredQuestions = mockQuestions.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleQuestion = (questionId: string) => {
    const isSelected = examData.selectedQuestions.includes(questionId);
    setExamData({
      ...examData,
      selectedQuestions: isSelected
        ? examData.selectedQuestions.filter(id => id !== questionId)
        : [...examData.selectedQuestions, questionId]
    });
  };

  const handleCreateExam = () => {
    if (!examData.title || !examData.type || examData.selectedQuestions.length === 0) {
      toast({
        title: "Incomplete exam",
        description: "Please fill in all required fields and select at least one question",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Exam created successfully",
      description: `"${examData.title}" has been created with ${examData.selectedQuestions.length} questions`,
    });

    // Reset form
    setExamData({
      title: '',
      type: '' as any,
      courseId: '',
      subjectId: '',
      chapterId: '',
      contentId: '',
      timeLimit: '',
      passingScore: '',
      maxAttempts: '',
      selectedQuestions: [],
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/admin/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
              <Award className="h-10 w-10 text-primary" />
              Create Exam
            </h1>
            <p className="text-muted-foreground text-lg mt-2">
              Design comprehensive assessments for your courses
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Exam Configuration */}
          <div className="lg:col-span-1 space-y-6">
            {/* Exam Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Exam Type</CardTitle>
                <CardDescription>Choose the type of exam</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { type: 'content', label: 'Content Practice', icon: Award, desc: 'After individual content/lesson', color: 'from-cyan-500 to-cyan-600' },
                  { type: 'practice', label: 'Practice Exam', icon: Target, desc: 'For practice and preparation', color: 'from-blue-500 to-blue-600' },
                  { type: 'chapter', label: 'Chapter Exam', icon: BookOpen, desc: 'Chapter-specific assessment', color: 'from-green-500 to-green-600' },
                  { type: 'subject', label: 'Subject Exam', icon: Layers, desc: 'Complete subject test', color: 'from-purple-500 to-purple-600' },
                  { type: 'course', label: 'Final Exam', icon: Trophy, desc: 'Course completion test', color: 'from-orange-500 to-orange-600' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.type}
                      onClick={() => setExamData({ ...examData, type: item.type as any })}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                        examData.type === item.type
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} shrink-0`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{item.label}</h4>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Exam Details */}
            <Card>
              <CardHeader>
                <CardTitle>Exam Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Exam Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Algebra Final Exam"
                    value={examData.title}
                    onChange={(e) => setExamData({ ...examData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Course *</Label>
                  <Select value={examData.courseId} onValueChange={(value) => setExamData({ ...examData, courseId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Advanced Mathematics</SelectItem>
                      <SelectItem value="2">Physics Mastery</SelectItem>
                      <SelectItem value="3">Chemistry Essentials</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {(examData.type === 'subject' || examData.type === 'chapter' || examData.type === 'content') && (
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select value={examData.subjectId} onValueChange={(value) => setExamData({ ...examData, subjectId: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="s1">Algebra</SelectItem>
                        <SelectItem value="s2">Geometry</SelectItem>
                        <SelectItem value="s3">Calculus</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {(examData.type === 'chapter' || examData.type === 'content') && (
                  <div className="space-y-2">
                    <Label>Chapter</Label>
                    <Select value={examData.chapterId} onValueChange={(value) => setExamData({ ...examData, chapterId: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select chapter" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="c1">Introduction</SelectItem>
                        <SelectItem value="c2">Linear Equations</SelectItem>
                        <SelectItem value="c3">Quadratic Functions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {examData.type === 'content' && (
                  <div className="space-y-2">
                    <Label>Content/Lesson *</Label>
                    <Select value={examData.contentId} onValueChange={(value) => setExamData({ ...examData, contentId: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select content" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="content1">Video: Introduction to Algebra</SelectItem>
                        <SelectItem value="content2">PDF: Algebraic Expressions Guide</SelectItem>
                        <SelectItem value="content3">Video: Solving Linear Equations</SelectItem>
                        <SelectItem value="content4">Text: Practice Problems Set 1</SelectItem>
                        <SelectItem value="content5">Video: Advanced Equation Solving</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-1">
                      This exam will appear after students complete the selected content
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="time" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Time (min)
                    </Label>
                    <Input
                      id="time"
                      type="number"
                      placeholder="60"
                      value={examData.timeLimit}
                      onChange={(e) => setExamData({ ...examData, timeLimit: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passing">Pass %</Label>
                    <Input
                      id="passing"
                      type="number"
                      placeholder="70"
                      value={examData.passingScore}
                      onChange={(e) => setExamData({ ...examData, passingScore: e.target.value })}
                    />
                  </div>
                </div>

                {examData.type === 'practice' && (
                  <div className="space-y-2">
                    <Label htmlFor="attempts">Max Attempts</Label>
                    <Input
                      id="attempts"
                      type="number"
                      placeholder="3"
                      value={examData.maxAttempts}
                      onChange={(e) => setExamData({ ...examData, maxAttempts: e.target.value })}
                    />
                  </div>
                )}

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Selected Questions</span>
                    <span className="font-semibold">{examData.selectedQuestions.length}</span>
                  </div>
                  <Button 
                    onClick={handleCreateExam}
                    className="w-full bg-gradient-to-r from-primary to-accent"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Create Exam
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Selection */}
          <div className="lg:col-span-2">
            <Card className="h-[800px] flex flex-col">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle>Select Questions</CardTitle>
                    <CardDescription>
                      Choose questions from the question bank ({examData.selectedQuestions.length} selected)
                    </CardDescription>
                  </div>
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search questions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-3">
                    {filteredQuestions.map((question) => (
                      <div
                        key={question.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          examData.selectedQuestions.includes(question.id)
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => handleToggleQuestion(question.id)}
                      >
                        <div className="flex items-start gap-3">
                          <Checkbox
                            checked={examData.selectedQuestions.includes(question.id)}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge variant="secondary" className="capitalize">
                                {question.type}
                              </Badge>
                              <Badge 
                                className={
                                  question.difficulty === 'easy' ? 'bg-green-500' :
                                  question.difficulty === 'medium' ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }
                              >
                                {question.difficulty}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {question.subject}
                              </span>
                            </div>
                            <p className="font-medium">{question.question}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
