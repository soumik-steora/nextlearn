import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import { Upload, FileText, CheckCircle, Clock, XCircle, Download } from 'lucide-react';
import { TeacherAssessment } from '@/types/lms';
import { toast } from '@/hooks/use-toast';

export default function TeacherTraining() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  // Mock submitted assessments
  const [assessments] = useState<TeacherAssessment[]>([
    {
      id: '1',
      courseId: courseId || '1',
      studentId: 'user1',
      studentName: 'Current User',
      title: 'Lesson Plan - Introduction to Algebra',
      description: 'Complete lesson plan covering basic algebraic concepts',
      files: [
        { id: 'f1', name: 'lesson-plan.pdf', type: 'application/pdf', url: '#', size: 245000 },
        { id: 'f2', name: 'worksheet.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', url: '#', size: 125000 }
      ],
      submittedAt: '2024-01-15T10:30:00',
      grade: 'A',
      feedback: 'Excellent work! Your lesson plan is well-structured and covers all key concepts.',
      evaluatedAt: '2024-01-20T14:20:00'
    },
    {
      id: '2',
      courseId: courseId || '1',
      studentId: 'user1',
      studentName: 'Current User',
      title: 'Teaching Methodology Assignment',
      description: 'Analysis of different teaching methodologies',
      files: [
        { id: 'f3', name: 'methodology-analysis.pdf', type: 'application/pdf', url: '#', size: 180000 }
      ],
      submittedAt: '2024-01-22T09:15:00'
    }
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || files.length === 0) {
      toast({
        title: 'Error',
        description: 'Please fill all fields and upload at least one file',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Success',
      description: 'Assessment submitted successfully!'
    });

    setTitle('');
    setDescription('');
    setFiles([]);
  };

  const getStatusIcon = (assessment: TeacherAssessment) => {
    if (assessment.grade) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
    return <Clock className="h-5 w-5 text-yellow-500" />;
  };

  const getStatusBadge = (assessment: TeacherAssessment) => {
    if (assessment.grade) {
      return <Badge variant="default">Graded: {assessment.grade}</Badge>;
    }
    return <Badge variant="secondary">Pending Evaluation</Badge>;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-8">
          <div>
            <Button variant="ghost" onClick={() => navigate('/courses')} className="mb-4">
              ← Back to Courses
            </Button>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Teacher Training Course
            </h1>
            <p className="text-muted-foreground mt-2">
              Submit your teaching assessments and track your progress
            </p>
          </div>

          {/* Submit New Assessment */}
          <Card>
            <CardHeader>
              <CardTitle>Submit Assessment</CardTitle>
              <CardDescription>
                Upload your teaching materials, lesson plans, or assignments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Assessment Title *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Lesson Plan for Chapter 1"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your assessment..."
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="files">Upload Files *</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <Input
                      id="files"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Label htmlFor="files" className="cursor-pointer">
                      <Button type="button" variant="outline" asChild>
                        <span>Choose Files</span>
                      </Button>
                    </Label>
                    <p className="text-sm text-muted-foreground mt-2">
                      PDF, DOCX, PPTX, images (Max 10MB per file)
                    </p>
                  </div>
                  
                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((file, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 border rounded">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm flex-1">{file.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full">
                  Submit Assessment
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Submitted Assessments */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Your Submissions</h2>
            <div className="space-y-4">
              {assessments.map((assessment) => (
                <Card key={assessment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getStatusIcon(assessment)}
                          <CardTitle className="text-lg">{assessment.title}</CardTitle>
                        </div>
                        <CardDescription>{assessment.description}</CardDescription>
                      </div>
                      {getStatusBadge(assessment)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <Label className="text-muted-foreground">Submitted</Label>
                        <p>{new Date(assessment.submittedAt).toLocaleString()}</p>
                      </div>
                      {assessment.evaluatedAt && (
                        <div>
                          <Label className="text-muted-foreground">Evaluated</Label>
                          <p>{new Date(assessment.evaluatedAt).toLocaleString()}</p>
                        </div>
                      )}
                    </div>

                    <div>
                      <Label className="text-muted-foreground mb-2 block">Attached Files</Label>
                      <div className="grid gap-2">
                        {assessment.files.map((file) => (
                          <div
                            key={file.id}
                            className="flex items-center justify-between p-3 border rounded hover:bg-accent/50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-primary" />
                              <div>
                                <p className="font-medium text-sm">{file.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {formatFileSize(file.size)}
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {assessment.feedback && (
                      <div className="p-4 bg-accent/30 border border-primary/20 rounded-lg">
                        <Label className="text-muted-foreground mb-2 block">Instructor Feedback</Label>
                        <p className="text-sm">{assessment.feedback}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
