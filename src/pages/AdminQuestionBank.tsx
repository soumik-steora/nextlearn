import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  FileQuestion, ArrowLeft, Plus, X, Save, Search,
  CheckCircle2, Circle, Edit2, Trash2, Upload, Download
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';

export default function AdminQuestionBank() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('create');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadedQuestions, setUploadedQuestions] = useState<any[]>([]);

  const [questionData, setQuestionData] = useState({
    courseId: '',
    subjectId: '',
    chapterId: '',
    type: '' as 'single' | 'multiple' | 'fill',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: [] as string[],
    difficulty: '' as 'easy' | 'medium' | 'hard',
  });

  const handleAddOption = () => {
    setQuestionData({
      ...questionData,
      options: [...questionData.options, '']
    });
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = questionData.options.filter((_, i) => i !== index);
    setQuestionData({ ...questionData, options: newOptions });
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...questionData.options];
    newOptions[index] = value;
    setQuestionData({ ...questionData, options: newOptions });
  };

  const handleCorrectAnswerToggle = (option: string) => {
    if (questionData.type === 'single') {
      setQuestionData({ ...questionData, correctAnswer: [option] });
    } else {
      const newAnswers = questionData.correctAnswer.includes(option)
        ? questionData.correctAnswer.filter(a => a !== option)
        : [...questionData.correctAnswer, option];
      setQuestionData({ ...questionData, correctAnswer: newAnswers });
    }
  };

  const handleSaveQuestion = () => {
    if (!questionData.question || !questionData.type || !questionData.difficulty) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    if ((questionData.type === 'single' || questionData.type === 'multiple') && questionData.options.some(opt => !opt)) {
      toast({
        title: "Incomplete options",
        description: "Please fill in all option fields",
        variant: "destructive"
      });
      return;
    }

    if (questionData.correctAnswer.length === 0) {
      toast({
        title: "No correct answer",
        description: "Please mark the correct answer(s)",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Question saved",
      description: "Question has been added to the question bank",
    });

    // Reset form
    setQuestionData({
      courseId: '',
      subjectId: '',
      chapterId: '',
      type: '' as any,
      question: '',
      options: ['', '', '', ''],
      correctAnswer: [],
      difficulty: '' as any,
    });
  };

  const handleExcelUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const questions = jsonData.map((row: any, index: number) => {
          const options = [row.Option1, row.Option2, row.Option3, row.Option4].filter(Boolean);
          const correctAnswers = row.CorrectAnswer?.split(',').map((a: string) => a.trim()) || [];
          
          return {
            id: `uploaded-${index + 1}`,
            question: row.Question || '',
            type: row.Type?.toLowerCase() || 'single',
            difficulty: row.Difficulty?.toLowerCase() || 'medium',
            course: row.Course || '',
            subject: row.Subject || '',
            chapter: row.Chapter || '',
            options: options,
            correctAnswer: correctAnswers,
            tags: row.Tags?.split(',').map((t: string) => t.trim()) || []
          };
        });

        setUploadedQuestions(questions);
        toast({
          title: "Upload successful",
          description: `${questions.length} questions imported from Excel`,
        });
      } catch (error) {
        toast({
          title: "Upload failed",
          description: "Please check your Excel file format",
          variant: "destructive"
        });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const downloadTemplate = () => {
    const template = [
      {
        Question: 'What is 2+2?',
        Type: 'single',
        Option1: '3',
        Option2: '4',
        Option3: '5',
        Option4: '6',
        CorrectAnswer: '4',
        Difficulty: 'easy',
        Course: 'Mathematics',
        Subject: 'Arithmetic',
        Chapter: 'Addition',
        Tags: 'basic,math'
      }
    ];
    
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Questions');
    XLSX.writeFile(wb, 'question-bank-template.xlsx');
  };

  const mockQuestions = [
    {
      id: '1',
      question: 'What is the derivative of x²?',
      type: 'single',
      difficulty: 'easy',
      course: 'Mathematics',
      subject: 'Calculus',
      options: ['2x', 'x', '2', 'x²'],
      correctAnswer: ['2x']
    },
    {
      id: '2',
      question: 'Select all prime numbers:',
      type: 'multiple',
      difficulty: 'medium',
      course: 'Mathematics',
      subject: 'Number Theory',
      options: ['2', '4', '7', '9', '11'],
      correctAnswer: ['2', '7', '11']
    },
    {
      id: '3',
      question: 'Newton\'s second law states F = __',
      type: 'fill',
      difficulty: 'easy',
      course: 'Physics',
      subject: 'Mechanics',
      correctAnswer: ['ma']
    },
  ];

  const allQuestions = [...mockQuestions, ...uploadedQuestions];
  
  const filteredQuestions = allQuestions.filter(q => 
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (q.subject && q.subject.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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
              <FileQuestion className="h-10 w-10 text-primary" />
              Question Bank
            </h1>
            <p className="text-muted-foreground text-lg mt-2">
              Create and manage questions for all types of assessments
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="create">Create Question</TabsTrigger>
            <TabsTrigger value="manage">Manage Questions</TabsTrigger>
          </TabsList>

          {/* Create Question Tab */}
          <TabsContent value="create" className="space-y-6">
            {/* Question Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Question Type</CardTitle>
                <CardDescription>Choose the type of question you want to create</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { type: 'single', label: 'Single Choice', desc: 'One correct answer', icon: Circle },
                    { type: 'multiple', label: 'Multiple Choice', desc: 'Multiple correct answers', icon: CheckCircle2 },
                    { type: 'fill', label: 'Fill in the Blank', desc: 'Text input answer', icon: Edit2 },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.type}
                        onClick={() => setQuestionData({ ...questionData, type: item.type as any, options: item.type === 'fill' ? [] : ['', '', '', ''], correctAnswer: [] })}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                          questionData.type === item.type
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Icon className="h-8 w-8 mb-3 text-primary" />
                        <h3 className="font-semibold mb-1">{item.label}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Question Details */}
            <Card>
              <CardHeader>
                <CardTitle>Question Details</CardTitle>
                <CardDescription>Provide information about the question</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Course Selection */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Course *</Label>
                    <Select value={questionData.courseId} onValueChange={(value) => setQuestionData({ ...questionData, courseId: value })}>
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

                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select value={questionData.subjectId} onValueChange={(value) => setQuestionData({ ...questionData, subjectId: value })}>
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

                  <div className="space-y-2">
                    <Label>Chapter (Optional)</Label>
                    <Select value={questionData.chapterId} onValueChange={(value) => setQuestionData({ ...questionData, chapterId: value })}>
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
                </div>

                {/* Difficulty */}
                <div className="space-y-2">
                  <Label>Difficulty Level *</Label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'easy', label: 'Easy', color: 'from-green-500 to-green-600' },
                      { value: 'medium', label: 'Medium', color: 'from-yellow-500 to-yellow-600' },
                      { value: 'hard', label: 'Hard', color: 'from-red-500 to-red-600' },
                    ].map((diff) => (
                      <div
                        key={diff.value}
                        onClick={() => setQuestionData({ ...questionData, difficulty: diff.value as any })}
                        className={`p-3 border-2 rounded-lg cursor-pointer transition-all text-center ${
                          questionData.difficulty === diff.value
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${diff.color} mx-auto mb-2`} />
                        <p className="font-semibold">{diff.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question Text */}
                <div className="space-y-2">
                  <Label htmlFor="question">Question *</Label>
                  <Textarea
                    id="question"
                    placeholder="Enter the question..."
                    rows={3}
                    value={questionData.question}
                    onChange={(e) => setQuestionData({ ...questionData, question: e.target.value })}
                  />
                </div>

                {/* Options for Single/Multiple Choice */}
                {(questionData.type === 'single' || questionData.type === 'multiple') && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Options *</Label>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleAddOption}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Option
                      </Button>
                    </div>
                    
                    <div className="space-y-3">
                      {questionData.options.map((option, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Checkbox
                            checked={questionData.correctAnswer.includes(option)}
                            onCheckedChange={() => handleCorrectAnswerToggle(option)}
                            disabled={!option}
                          />
                          <Input
                            placeholder={`Option ${index + 1}`}
                            value={option}
                            onChange={(e) => handleOptionChange(index, e.target.value)}
                            className="flex-1"
                          />
                          {questionData.options.length > 2 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveOption(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Check the box(es) next to the correct answer(s)
                    </p>
                  </div>
                )}

                {/* Fill in the Blank Answer */}
                {questionData.type === 'fill' && (
                  <div className="space-y-2">
                    <Label htmlFor="answer">Correct Answer *</Label>
                    <Input
                      id="answer"
                      placeholder="Enter the correct answer"
                      value={questionData.correctAnswer[0] || ''}
                      onChange={(e) => setQuestionData({ ...questionData, correctAnswer: [e.target.value] })}
                    />
                    <p className="text-sm text-muted-foreground">
                      For multiple acceptable answers, separate with commas (e.g., "ma, m*a")
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    onClick={handleSaveQuestion}
                    className="flex-1 bg-gradient-to-r from-primary to-accent"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Question
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setQuestionData({
                      courseId: '',
                      subjectId: '',
                      chapterId: '',
                      type: '' as any,
                      question: '',
                      options: ['', '', '', ''],
                      correctAnswer: [],
                      difficulty: '' as any,
                    })}
                  >
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manage Questions Tab */}
          <TabsContent value="manage" className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Button variant="outline" onClick={downloadTemplate}>
                <Download className="h-4 w-4 mr-2" />
                Download Template
              </Button>
              <Button variant="outline" className="relative">
                <Upload className="h-4 w-4 mr-2" />
                Upload Excel
                <Input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleExcelUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle>Question Library</CardTitle>
                    <CardDescription>Browse and manage all questions</CardDescription>
                  </div>
                  <div className="relative flex-1 max-w-md">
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
              <CardContent>
                <div className="space-y-4">
                  {filteredQuestions.map((q) => (
                    <div key={q.id} className="p-4 border rounded-lg hover:bg-accent/5 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge variant="secondary" className="capitalize">
                              {q.type.replace('-', ' ')}
                            </Badge>
                            <Badge 
                              className={
                                q.difficulty === 'easy' ? 'bg-green-500' :
                                q.difficulty === 'medium' ? 'bg-yellow-500' :
                                'bg-red-500'
                              }
                            >
                              {q.difficulty}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {q.course} • {q.subject}
                            </span>
                          </div>
                          <p className="font-medium mb-2">{q.question}</p>
                          {q.options && (
                            <div className="grid md:grid-cols-2 gap-2 text-sm">
                              {q.options.map((opt, i) => (
                                <div 
                                  key={i} 
                                  className={`p-2 rounded ${
                                    q.correctAnswer.includes(opt) 
                                      ? 'bg-green-500/10 border border-green-500/30' 
                                      : 'bg-muted'
                                  }`}
                                >
                                  {opt}
                                  {q.correctAnswer.includes(opt) && (
                                    <CheckCircle2 className="inline h-3 w-3 ml-1 text-green-600" />
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          {q.type === 'fill' && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">Correct answer: </span>
                              <span className="font-semibold text-green-600">{q.correctAnswer.join(', ')}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
