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
import { 
  BookOpen, Plus, X, ArrowLeft, Save, Eye,
  FolderOpen, FileText, Coins
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminCourseCreator() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('basic');

  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    class: '',
    price: '',
    duration: '',
    instructor: '',
    thumbnail: '',
    xpReward: '',
    subjects: [] as any[],
  });

  const [currentSubject, setCurrentSubject] = useState({
    title: '',
    description: '',
    chapters: [] as any[],
  });

  const [currentChapter, setCurrentChapter] = useState({
    title: '',
    xpReward: '',
  });

  const addSubject = () => {
    if (!currentSubject.title) {
      toast({
        title: "Subject title required",
        description: "Please enter a subject title",
        variant: "destructive"
      });
      return;
    }

    setCourseData({
      ...courseData,
      subjects: [...courseData.subjects, { ...currentSubject, id: Date.now().toString() }]
    });
    setCurrentSubject({ title: '', description: '', chapters: [] });
    toast({
      title: "Subject added",
      description: `"${currentSubject.title}" has been added to the course`,
    });
  };

  const addChapter = (subjectIndex: number) => {
    if (!currentChapter.title) {
      toast({
        title: "Chapter title required",
        variant: "destructive"
      });
      return;
    }

    const updatedSubjects = [...courseData.subjects];
    updatedSubjects[subjectIndex].chapters.push({
      ...currentChapter,
      id: Date.now().toString(),
      contents: []
    });
    setCourseData({ ...courseData, subjects: updatedSubjects });
    setCurrentChapter({ title: '', xpReward: '' });
  };

  const removeSubject = (index: number) => {
    const updatedSubjects = courseData.subjects.filter((_, i) => i !== index);
    setCourseData({ ...courseData, subjects: updatedSubjects });
  };

  const removeChapter = (subjectIndex: number, chapterIndex: number) => {
    const updatedSubjects = [...courseData.subjects];
    updatedSubjects[subjectIndex].chapters = updatedSubjects[subjectIndex].chapters.filter(
      (_: any, i: number) => i !== chapterIndex
    );
    setCourseData({ ...courseData, subjects: updatedSubjects });
  };

  const handleSaveDraft = () => {
    toast({
      title: "Draft saved",
      description: "Your course has been saved as a draft",
    });
  };

  const handlePublish = () => {
    if (!courseData.title || courseData.subjects.length === 0) {
      toast({
        title: "Incomplete course",
        description: "Please add course title and at least one subject",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Course published",
      description: `"${courseData.title}" is now live and available to students`,
    });
    navigate('/admin/dashboard');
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
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <BookOpen className="h-10 w-10 text-primary" />
                Create New Course
              </h1>
              <p className="text-muted-foreground text-lg mt-2">
                Build comprehensive courses with subjects, chapters, and content
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button 
                className="bg-gradient-to-r from-primary to-accent"
                onClick={handlePublish}
              >
                Publish Course
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="structure">Course Structure</TabsTrigger>
            <TabsTrigger value="review">Review</TabsTrigger>
          </TabsList>

          {/* Basic Info Tab */}
          <TabsContent value="basic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
                <CardDescription>Set up the basic details of your course</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Course Title *</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Advanced Mathematics"
                      value={courseData.title}
                      onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="class">Target Class *</Label>
                    <Select value={courseData.class} onValueChange={(value) => setCourseData({ ...courseData, class: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Grade 6">Grade 6</SelectItem>
                        <SelectItem value="Grade 7">Grade 7</SelectItem>
                        <SelectItem value="Grade 8">Grade 8</SelectItem>
                        <SelectItem value="Grade 9">Grade 9</SelectItem>
                        <SelectItem value="Grade 10">Grade 10</SelectItem>
                        <SelectItem value="Grade 11">Grade 11</SelectItem>
                        <SelectItem value="Grade 12">Grade 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructor">Instructor Name</Label>
                    <Input
                      id="instructor"
                      placeholder="e.g., Dr. Rajesh Kumar"
                      value={courseData.instructor}
                      onChange={(e) => setCourseData({ ...courseData, instructor: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Course Duration</Label>
                    <Input
                      id="duration"
                      placeholder="e.g., 12 weeks"
                      value={courseData.duration}
                      onChange={(e) => setCourseData({ ...courseData, duration: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="e.g., 4999"
                      value={courseData.price}
                      onChange={(e) => setCourseData({ ...courseData, price: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="xp" className="flex items-center gap-2">
                      <Coins className="h-4 w-4 text-primary" />
                      XP Reward (Course Completion)
                    </Label>
                    <Input
                      id="xp"
                      type="number"
                      placeholder="e.g., 500"
                      value={courseData.xpReward}
                      onChange={(e) => setCourseData({ ...courseData, xpReward: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Course Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what students will learn in this course..."
                    rows={4}
                    value={courseData.description}
                    onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thumbnail">Thumbnail URL</Label>
                  <Input
                    id="thumbnail"
                    placeholder="https://example.com/thumbnail.jpg"
                    value={courseData.thumbnail}
                    onChange={(e) => setCourseData({ ...courseData, thumbnail: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Course Structure Tab */}
          <TabsContent value="structure" className="space-y-6">
            {/* Add Subject */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-primary" />
                  Add Subject
                </CardTitle>
                <CardDescription>Create subjects that contain related chapters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject Title</Label>
                    <Input
                      placeholder="e.g., Algebra"
                      value={currentSubject.title}
                      onChange={(e) => setCurrentSubject({ ...currentSubject, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Brief description"
                      value={currentSubject.description}
                      onChange={(e) => setCurrentSubject({ ...currentSubject, description: e.target.value })}
                    />
                  </div>
                </div>
                <Button onClick={addSubject} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subject
                </Button>
              </CardContent>
            </Card>

            {/* Subjects List */}
            {courseData.subjects.map((subject, subjectIndex) => (
              <Card key={subject.id} className="border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <FolderOpen className="h-5 w-5" />
                        {subject.title}
                      </CardTitle>
                      <CardDescription>{subject.description}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSubject(subjectIndex)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Add Chapter */}
                  <div className="grid md:grid-cols-3 gap-4 p-4 bg-accent/5 rounded-lg">
                    <div className="space-y-2">
                      <Label>Chapter Title</Label>
                      <Input
                        placeholder="e.g., Linear Equations"
                        value={currentChapter.title}
                        onChange={(e) => setCurrentChapter({ ...currentChapter, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Coins className="h-4 w-4 text-primary" />
                        Chapter XP
                      </Label>
                      <Input
                        type="number"
                        placeholder="50"
                        value={currentChapter.xpReward}
                        onChange={(e) => setCurrentChapter({ ...currentChapter, xpReward: e.target.value })}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button 
                        onClick={() => addChapter(subjectIndex)} 
                        className="w-full"
                        size="sm"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Chapter
                      </Button>
                    </div>
                  </div>

                  {/* Chapters List */}
                  {subject.chapters.length > 0 && (
                    <div className="space-y-2">
                      <Label>Chapters ({subject.chapters.length})</Label>
                      {subject.chapters.map((chapter: any, chapterIndex: number) => (
                        <div
                          key={chapter.id}
                          className="flex items-center justify-between p-3 bg-background border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{chapter.title}</p>
                              {chapter.xpReward && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Coins className="h-3 w-3" />
                                  {chapter.xpReward} XP
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="secondary">{chapter.contents?.length || 0} content items</Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeChapter(subjectIndex, chapterIndex)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {courseData.subjects.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="p-12 text-center">
                  <FolderOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No subjects added yet. Create your first subject above.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Review Tab */}
          <TabsContent value="review" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Summary</CardTitle>
                <CardDescription>Review your course before publishing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-muted-foreground">Course Title</Label>
                    <p className="font-semibold text-lg">{courseData.title || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Target Class</Label>
                    <p className="font-semibold text-lg">{courseData.class || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Instructor</Label>
                    <p className="font-semibold text-lg">{courseData.instructor || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Duration</Label>
                    <p className="font-semibold text-lg">{courseData.duration || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Price</Label>
                    <p className="font-semibold text-lg">
                      {courseData.price ? `₹${courseData.price}` : 'Not set'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <Coins className="h-4 w-4" />
                      Completion XP
                    </Label>
                    <p className="font-semibold text-lg">
                      {courseData.xpReward ? `${courseData.xpReward} XP` : 'Not set'}
                    </p>
                  </div>
                </div>

                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  <p className="mt-1">{courseData.description || 'No description provided'}</p>
                </div>

                <div>
                  <Label className="text-muted-foreground mb-3 block">Course Structure</Label>
                  <div className="space-y-3">
                    {courseData.subjects.map((subject, i) => (
                      <div key={subject.id} className="p-4 border rounded-lg">
                        <p className="font-semibold mb-2">Subject {i + 1}: {subject.title}</p>
                        <p className="text-sm text-muted-foreground mb-2">{subject.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {subject.chapters.map((chapter: any, j: number) => (
                            <Badge key={chapter.id} variant="secondary">
                              Chapter {j + 1}: {chapter.title}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                    {courseData.subjects.length === 0 && (
                      <p className="text-muted-foreground italic">No subjects added</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
