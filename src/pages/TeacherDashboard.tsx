import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, BookOpen, TrendingUp, Award, Clock, CheckCircle2, 
  AlertCircle, BarChart3, FileText, Download, Send 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState('10-A');

  const classes = [
    { id: '10-A', name: 'Class 10-A', students: 35, courses: 4, avgProgress: 78 },
    { id: '10-B', name: 'Class 10-B', students: 32, courses: 4, avgProgress: 72 },
    { id: '11-A', name: 'Class 11-A', students: 30, courses: 5, avgProgress: 65 },
  ];

  const students = [
    { id: '1', name: 'Rahul Sharma', progress: 85, assignments: 12, pending: 2, avgScore: 88, status: 'excellent' },
    { id: '2', name: 'Priya Patel', progress: 92, assignments: 14, pending: 0, avgScore: 95, status: 'excellent' },
    { id: '3', name: 'Amit Kumar', progress: 65, assignments: 10, pending: 4, avgScore: 72, status: 'needs-attention' },
    { id: '4', name: 'Sneha Gupta', progress: 78, assignments: 13, pending: 1, avgScore: 82, status: 'good' },
    { id: '5', name: 'Vikram Singh', progress: 55, assignments: 8, pending: 6, avgScore: 68, status: 'needs-attention' },
  ];

  const assignments = [
    { id: '1', title: 'Mathematics - Chapter 5 Quiz', dueDate: '2024-01-20', submitted: 28, total: 35, status: 'active' },
    { id: '2', title: 'Science - Lab Report', dueDate: '2024-01-22', submitted: 18, total: 35, status: 'active' },
    { id: '3', title: 'English - Essay Writing', dueDate: '2024-01-18', submitted: 35, total: 35, status: 'completed' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'needs-attention': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
            <Users className="h-10 w-10 text-primary" />
            Teacher Dashboard
          </h1>
          <p className="text-muted-foreground text-lg mt-2">
            Manage your classes, track student progress, and review assignments
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">97</p>
                </div>
                <Users className="h-10 w-10 text-blue-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Courses</p>
                  <p className="text-3xl font-bold text-green-600">13</p>
                </div>
                <BookOpen className="h-10 w-10 text-green-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Progress</p>
                  <p className="text-3xl font-bold text-orange-600">72%</p>
                </div>
                <TrendingUp className="h-10 w-10 text-orange-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                  <p className="text-3xl font-bold text-purple-600">46</p>
                </div>
                <FileText className="h-10 w-10 text-purple-600 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Class Selection */}
        <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
          {classes.map((cls) => (
            <Button
              key={cls.id}
              variant={selectedClass === cls.id ? 'default' : 'outline'}
              onClick={() => setSelectedClass(cls.id)}
              className="flex-shrink-0"
            >
              {cls.name}
            </Button>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Student Progress</h2>
              <Button 
                variant="outline"
                onClick={() => toast({ title: "Export", description: "Student progress report exported successfully" })}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>

            <div className="grid gap-4">
              {students.map((student) => (
                <Card key={student.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{student.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {student.assignments} assignments • {student.pending} pending
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(student.status)}>
                        {student.status.replace('-', ' ')}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Overall Progress</span>
                          <span className="text-sm font-bold">{student.progress}%</span>
                        </div>
                        <Progress value={student.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Average Score</span>
                        <span className="text-lg font-bold text-primary">{student.avgScore}%</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => navigate(`/profile?student=${student.id}`)}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => toast({ title: "Message", description: `Opening chat with ${student.name}` })}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Assignments</h2>
              <Button>
                <FileText className="h-4 w-4 mr-2" />
                Create Assignment
              </Button>
            </div>

            <div className="grid gap-4">
              {assignments.map((assignment) => (
                <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg mb-2">{assignment.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            Due: {assignment.dueDate}
                          </div>
                          <Badge variant={assignment.status === 'completed' ? 'default' : 'secondary'}>
                            {assignment.status}
                          </Badge>
                        </div>
                      </div>
                      {assignment.status === 'completed' ? (
                        <CheckCircle2 className="h-6 w-6 text-green-500" />
                      ) : (
                        <AlertCircle className="h-6 w-6 text-orange-500" />
                      )}
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Submission Progress</span>
                        <span className="text-sm font-bold">
                          {assignment.submitted}/{assignment.total} ({Math.round((assignment.submitted / assignment.total) * 100)}%)
                        </span>
                      </div>
                      <Progress value={(assignment.submitted / assignment.total) * 100} className="h-2" />
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => navigate(`/course/${assignment.id}/test/${assignment.id}`)}
                      >
                        View Submissions
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => navigate(`/course/${assignment.id}/test/${assignment.id}`)}
                      >
                        Grade Assignments
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  Class Analytics
                </CardTitle>
                <CardDescription>Detailed performance metrics for {selectedClass}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-bold">Performance Distribution</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Excellent (80-100%)</span>
                          <span className="text-sm font-bold">45%</span>
                        </div>
                        <Progress value={45} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Good (60-79%)</span>
                          <span className="text-sm font-bold">35%</span>
                        </div>
                        <Progress value={35} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Needs Attention (0-59%)</span>
                          <span className="text-sm font-bold">20%</span>
                        </div>
                        <Progress value={20} className="h-2" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold">Engagement Metrics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Daily Active Students</span>
                        <span className="text-lg font-bold text-primary">28/35</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Avg. Study Time</span>
                        <span className="text-lg font-bold text-primary">2.5 hrs</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Completion Rate</span>
                        <span className="text-lg font-bold text-primary">78%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6">
                  <Download className="h-4 w-4 mr-2" />
                  Download Full Analytics Report
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
