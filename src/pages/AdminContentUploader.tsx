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
import { 
  Upload, ArrowLeft, Video, FileText, Image as ImageIcon, 
  File, Coins, Save, CheckCircle2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminContentUploader() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const [contentData, setContentData] = useState({
    courseId: '',
    subjectId: '',
    chapterId: '',
    title: '',
    type: '' as 'video' | 'text' | 'image' | 'pdf' | 'latex',
    url: '',
    text: '',
    duration: '',
    xpReward: '',
    file: null as File | null,
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setContentData({ ...contentData, file });
      toast({
        title: "File selected",
        description: `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`,
      });
    }
  };

  const handleUpload = async () => {
    if (!contentData.title || !contentData.type) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);

    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      toast({
        title: "Content uploaded successfully",
        description: `"${contentData.title}" has been added to the chapter`,
      });
      setContentData({
        courseId: '',
        subjectId: '',
        chapterId: '',
        title: '',
        type: '' as any,
        url: '',
        text: '',
        duration: '',
        xpReward: '',
        file: null,
      });
    }, 2000);
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'pdf': return File;
      case 'image': return ImageIcon;
      case 'text': return FileText;
      case 'latex': return FileText;
      default: return FileText;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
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
              <Upload className="h-10 w-10 text-primary" />
              Upload Content
            </h1>
            <p className="text-muted-foreground text-lg mt-2">
              Add learning materials to your courses
            </p>
          </div>
        </div>

        {/* Content Type Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Content Type</CardTitle>
            <CardDescription>Choose the type of content you want to upload</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { type: 'video', label: 'Video', icon: Video, color: 'from-red-500 to-red-600' },
                { type: 'pdf', label: 'PDF', icon: File, color: 'from-blue-500 to-blue-600' },
                { type: 'image', label: 'Image', icon: ImageIcon, color: 'from-green-500 to-green-600' },
                { type: 'text', label: 'Text', icon: FileText, color: 'from-purple-500 to-purple-600' },
                { type: 'latex', label: 'LaTeX', icon: FileText, color: 'from-orange-500 to-orange-600' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.type}
                    onClick={() => setContentData({ ...contentData, type: item.type as any })}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                      contentData.type === item.type
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} mx-auto w-fit mb-2`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-center font-semibold text-sm">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Content Details */}
        <Card>
          <CardHeader>
            <CardTitle>Content Details</CardTitle>
            <CardDescription>Provide information about the content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Course Selection */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Course *</Label>
                <Select value={contentData.courseId} onValueChange={(value) => setContentData({ ...contentData, courseId: value })}>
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
                <Label>Subject *</Label>
                <Select value={contentData.subjectId} onValueChange={(value) => setContentData({ ...contentData, subjectId: value })}>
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
                <Label>Chapter *</Label>
                <Select value={contentData.chapterId} onValueChange={(value) => setContentData({ ...contentData, chapterId: value })}>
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

            {/* Title and Duration */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Content Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Introduction to Algebra"
                  value={contentData.title}
                  onChange={(e) => setContentData({ ...contentData, title: e.target.value })}
                />
              </div>

              {contentData.type === 'video' && (
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 15 min"
                    value={contentData.duration}
                    onChange={(e) => setContentData({ ...contentData, duration: e.target.value })}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="xp" className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-primary" />
                  XP Reward
                </Label>
                <Input
                  id="xp"
                  type="number"
                  placeholder="e.g., 10"
                  value={contentData.xpReward}
                  onChange={(e) => setContentData({ ...contentData, xpReward: e.target.value })}
                />
              </div>
            </div>

            {/* File Upload or URL */}
            {contentData.type && contentData.type !== 'text' && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-sm text-muted-foreground">Upload file or provide URL</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file">Upload File</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                    <input
                      type="file"
                      id="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      accept={
                        contentData.type === 'video' ? 'video/*' :
                        contentData.type === 'pdf' ? '.pdf' :
                        contentData.type === 'image' ? 'image/*' :
                        '*'
                      }
                    />
                    <label htmlFor="file" className="cursor-pointer">
                      <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      {contentData.file ? (
                        <div>
                          <p className="font-semibold text-lg">{contentData.file.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(contentData.file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="font-semibold text-lg">Click to upload</p>
                          <p className="text-sm text-muted-foreground">or drag and drop</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url">Content URL</Label>
                  <Input
                    id="url"
                    placeholder="https://example.com/video.mp4"
                    value={contentData.url}
                    onChange={(e) => setContentData({ ...contentData, url: e.target.value })}
                  />
                </div>
              </div>
            )}

            {/* Text Content */}
            {contentData.type === 'text' && (
              <div className="space-y-2">
                <Label htmlFor="text">Text Content *</Label>
                <Textarea
                  id="text"
                  placeholder="Enter the text content..."
                  rows={10}
                  value={contentData.text}
                  onChange={(e) => setContentData({ ...contentData, text: e.target.value })}
                />
              </div>
            )}

            {/* LaTeX Content */}
            {contentData.type === 'latex' && (
              <div className="space-y-2">
                <Label htmlFor="latex">LaTeX Content *</Label>
                <Textarea
                  id="latex"
                  placeholder="Enter LaTeX code..."
                  rows={10}
                  value={contentData.text}
                  onChange={(e) => setContentData({ ...contentData, text: e.target.value })}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Example: \frac{"{x^2 + 2x + 1}"}{"{x - 1}"}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button 
                onClick={handleUpload}
                disabled={uploading}
                className="flex-1 bg-gradient-to-r from-primary to-accent"
              >
                {uploading ? (
                  <>
                    <Upload className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Upload Content
                  </>
                )}
              </Button>
              <Button variant="outline" className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Uploads */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Uploads</CardTitle>
            <CardDescription>Your recently added content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { title: 'Introduction to Algebra', type: 'video', course: 'Mathematics', duration: '15 min', xp: 10 },
                { title: 'Newton\'s Laws PDF', type: 'pdf', course: 'Physics', xp: 5 },
                { title: 'Chemical Reactions', type: 'text', course: 'Chemistry', xp: 8 },
              ].map((item, i) => {
                const Icon = getContentIcon(item.type);
                return (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-accent/5 transition-colors gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.course}
                          {item.duration && ` • ${item.duration}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Coins className="h-3 w-3" />
                        {item.xp} XP
                      </Badge>
                      <Badge className="capitalize">{item.type}</Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
