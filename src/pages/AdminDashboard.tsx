import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, BookOpen, FileQuestion, Video, Users, 
  TrendingUp, Plus, Settings, BarChart3, Award
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { icon: BookOpen, label: 'Total Courses', value: '24', change: '+3', color: 'from-blue-500 to-blue-600' },
    { icon: FileQuestion, label: 'Question Bank', value: '1,247', change: '+156', color: 'from-green-500 to-green-600' },
    { icon: Video, label: 'Content Items', value: '456', change: '+28', color: 'from-purple-500 to-purple-600' },
    { icon: Users, label: 'Active Students', value: '2,453', change: '+89', color: 'from-orange-500 to-orange-600' },
  ];

  const recentCourses = [
    { id: '1', title: 'Advanced Mathematics', status: 'Published', students: 245, lastUpdated: '2 days ago' },
    { id: '2', title: 'Physics Mastery', status: 'Draft', students: 0, lastUpdated: '5 hours ago' },
    { id: '3', title: 'Chemistry Essentials', status: 'Published', students: 189, lastUpdated: '1 week ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <Shield className="h-10 w-10 text-primary" />
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground text-lg mt-2">
                Create and manage courses, content, and assessments
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/admin/settings')}
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent"
                onClick={() => navigate('/admin/course-creator')}
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Course
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-green-600">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card 
            className="hover:shadow-lg transition-all cursor-pointer hover:scale-105 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20"
            onClick={() => navigate('/admin/course-creator')}
          >
            <CardContent className="p-6 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-3 text-blue-600" />
              <h3 className="font-semibold text-lg mb-1">Create Course</h3>
              <p className="text-sm text-muted-foreground">Build new courses with subjects and chapters</p>
            </CardContent>
          </Card>

          <Card 
            className="hover:shadow-lg transition-all cursor-pointer hover:scale-105 bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20"
            onClick={() => navigate('/admin/content-uploader')}
          >
            <CardContent className="p-6 text-center">
              <Video className="h-12 w-12 mx-auto mb-3 text-purple-600" />
              <h3 className="font-semibold text-lg mb-1">Upload Content</h3>
              <p className="text-sm text-muted-foreground">Add videos, PDFs, and learning materials</p>
            </CardContent>
          </Card>

          <Card 
            className="hover:shadow-lg transition-all cursor-pointer hover:scale-105 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20"
            onClick={() => navigate('/admin/question-bank')}
          >
            <CardContent className="p-6 text-center">
              <FileQuestion className="h-12 w-12 mx-auto mb-3 text-green-600" />
              <h3 className="font-semibold text-lg mb-1">Question Bank</h3>
              <p className="text-sm text-muted-foreground">Manage questions for all exam types</p>
            </CardContent>
          </Card>

          <Card 
            className="hover:shadow-lg transition-all cursor-pointer hover:scale-105 bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20"
            onClick={() => navigate('/admin/exam-creator')}
          >
            <CardContent className="p-6 text-center">
              <Award className="h-12 w-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-semibold text-lg mb-1">Create Exams</h3>
              <p className="text-sm text-muted-foreground">Design practice, chapter, and final exams</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="recent">Recent Activity</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Courses</CardTitle>
                <CardDescription>Your latest course creations and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentCourses.map((course) => (
                    <div 
                      key={course.id} 
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-accent/5 transition-colors gap-3"
                    >
                      <div>
                        <h4 className="font-semibold text-lg">{course.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {course.students} students • Updated {course.lastUpdated}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant={course.status === 'Published' ? 'default' : 'secondary'}
                          className={course.status === 'Published' ? 'bg-green-500' : ''}
                        >
                          {course.status}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/admin/course-creator?edit=${course.id}`)}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Activity Tab */}
          <TabsContent value="recent" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest changes and updates across the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'Created new course', item: 'Physics Mastery', time: '2 hours ago', type: 'course' },
                    { action: 'Added 25 questions', item: 'Mathematics Question Bank', time: '5 hours ago', type: 'question' },
                    { action: 'Uploaded video content', item: 'Chemistry Chapter 3', time: '1 day ago', type: 'content' },
                    { action: 'Published exam', item: 'Biology Final Exam', time: '2 days ago', type: 'exam' },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-start gap-4 p-3 border-l-4 border-primary bg-accent/5 rounded">
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.item}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Course Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Advanced Mathematics', completion: 87, students: 245 },
                      { name: 'Physics Mastery', completion: 72, students: 198 },
                      { name: 'Chemistry Essentials', completion: 91, students: 189 },
                    ].map((course, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{course.name}</span>
                          <span className="text-muted-foreground">{course.completion}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                            style={{ width: `${course.completion}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{course.students} students enrolled</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Average Completion Rate</span>
                        <span className="text-sm font-bold">83.5%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '83.5%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Student Satisfaction</span>
                        <span className="text-sm font-bold">4.7/5.0</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Content Quality Score</span>
                        <span className="text-sm font-bold">92%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
