import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  School, Users, UserCheck, BookOpen, TrendingUp, Award, 
  Shield, Settings, Download, Plus, BarChart3, Crown, Upload,
  UserPlus, GraduationCap, Target
} from 'lucide-react';
import BulkUploadDialog from '@/components/BulkUploadDialog';
import CourseAssignmentDialog from '@/components/CourseAssignmentDialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

export default function SchoolDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadType, setUploadType] = useState<'students' | 'teachers'>('students');
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);

  const licenseInfo = {
    type: 'Premium School License',
    totalSeats: 110,
    usedSeats: 87,
    teachers: 9,
    students: 78,
    expiryDate: '2025-12-31',
    status: 'active'
  };

  const teachers = [
    { id: '1', name: 'Dr. Rajesh Kumar', classes: 3, students: 97, avgPerformance: 82, courses: 13 },
    { id: '2', name: 'Mrs. Priya Sharma', classes: 2, students: 65, avgPerformance: 88, courses: 8 },
    { id: '3', name: 'Mr. Amit Verma', classes: 2, students: 58, avgPerformance: 75, courses: 10 },
  ];

  const departments = [
    { name: 'Science', students: 156, teachers: 4, avgProgress: 78, courses: 12 },
    { name: 'Mathematics', students: 142, teachers: 3, avgProgress: 82, courses: 10 },
    { name: 'Languages', students: 128, teachers: 3, avgProgress: 85, courses: 15 },
    { name: 'Social Studies', students: 134, teachers: 2, avgProgress: 72, courses: 8 },
  ];

  const recentActivities = [
    { id: '1', action: 'New teacher added', user: 'Admin', time: '2 hours ago', type: 'success' },
    { id: '2', action: 'License renewed', user: 'Principal', time: '1 day ago', type: 'success' },
    { id: '3', action: '15 new students enrolled', user: 'Admin', time: '3 days ago', type: 'info' },
    { id: '4', action: 'Course completion milestone', user: 'System', time: '5 days ago', type: 'achievement' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <School className="h-10 w-10 text-primary" />
                School Dashboard
              </h1>
              <p className="text-muted-foreground text-lg mt-2">
                Manage licenses, teachers, students, and track institutional performance
              </p>
            </div>
            <div className="flex gap-3">
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/school-profile')}
              >
                <School className="h-5 w-5 mr-2" />
                Profile
              </Button>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent"
                onClick={() => navigate('/school-settings')}
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* License Status Card */}
        <Card className="mb-8 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 border-2 border-purple-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                  <Crown className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{licenseInfo.type}</h3>
                  <p className="text-muted-foreground">Active until {licenseInfo.expiryDate}</p>
                </div>
              </div>
              <Badge className="bg-green-500 text-white text-lg px-4 py-2">Active</Badge>
            </div>
            
            <div className="mt-6 grid grid-cols-4 gap-4">
              <div className="p-4 bg-background/80 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Seats</p>
                <p className="text-3xl font-bold">{licenseInfo.totalSeats}</p>
              </div>
              <div className="p-4 bg-background/80 rounded-lg">
                <p className="text-sm text-muted-foreground">Used Seats</p>
                <p className="text-3xl font-bold text-primary">{licenseInfo.usedSeats}</p>
              </div>
              <div className="p-4 bg-background/80 rounded-lg">
                <p className="text-sm text-muted-foreground">Teachers</p>
                <p className="text-3xl font-bold text-blue-600">{licenseInfo.teachers}</p>
              </div>
              <div className="p-4 bg-background/80 rounded-lg">
                <p className="text-sm text-muted-foreground">Students</p>
                <p className="text-3xl font-bold text-green-600">{licenseInfo.students}</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Seat Usage</span>
                <span className="text-sm font-bold">{Math.round((licenseInfo.usedSeats / licenseInfo.totalSeats) * 100)}%</span>
              </div>
              <Progress value={(licenseInfo.usedSeats / licenseInfo.totalSeats) * 100} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="h-10 w-10 text-blue-600" />
                <Badge className="bg-blue-500">+12 this month</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-4xl font-bold text-blue-600">243</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <UserCheck className="h-10 w-10 text-green-600" />
                <Badge className="bg-green-500">9 Active</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Teachers</p>
              <p className="text-4xl font-bold text-green-600">9</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <BookOpen className="h-10 w-10 text-orange-600" />
                <Badge className="bg-orange-500">45 Active</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Total Courses</p>
              <p className="text-4xl font-bold text-orange-600">45</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="h-10 w-10 text-purple-600" />
                <Badge className="bg-purple-500">+5% up</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Avg Performance</p>
              <p className="text-4xl font-bold text-purple-600">79%</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="teachers">Teachers</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Institution Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Overall Completion Rate</span>
                      <span className="text-sm font-bold">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Student Engagement</span>
                      <span className="text-sm font-bold">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Average Score</span>
                      <span className="text-sm font-bold">79%</span>
                    </div>
                    <Progress value={79} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Top Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-yellow-500 rounded-lg">
                          <Crown className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium">Excellence Award</span>
                      </div>
                      <Badge>Grade 10</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500 rounded-lg">
                          <TrendingUp className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium">Best Progress</span>
                      </div>
                      <Badge>Grade 11</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500 rounded-lg">
                          <Award className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium">100% Completion</span>
                      </div>
                      <Badge>Science Dept</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Student Management
                    </CardTitle>
                    <CardDescription>Manage enrolled students and their course access</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setUploadType('students');
                        setUploadDialogOpen(true);
                      }}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Upload
                    </Button>
                    <Button 
                      onClick={() => setAssignDialogOpen(true)}
                      className="bg-gradient-to-r from-primary to-accent"
                    >
                      <GraduationCap className="h-4 w-4 mr-2" />
                      Assign Courses
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Enrolled Courses</TableHead>
                        <TableHead>Avg. Performance</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: 'Rahul Sharma', class: 'Grade 10', courses: 5, performance: 85, status: 'Active' },
                        { name: 'Priya Patel', class: 'Grade 10', courses: 6, performance: 92, status: 'Active' },
                        { name: 'Amit Kumar', class: 'Grade 11', courses: 4, performance: 78, status: 'Active' },
                        { name: 'Sneha Reddy', class: 'Grade 11', courses: 7, performance: 88, status: 'Active' },
                        { name: 'Vikram Singh', class: 'Grade 12', courses: 5, performance: 81, status: 'Active' },
                      ].map((student, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-semibold">{student.name}</TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>{student.courses} courses</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={student.performance} className="w-16 h-2" />
                              <span className="text-sm">{student.performance}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              {student.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => navigate(`/profile?student=${student.name}`)}
                            >
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Teachers Tab */}
          <TabsContent value="teachers" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <UserCheck className="h-5 w-5 text-primary" />
                      Teaching Staff
                    </CardTitle>
                    <CardDescription>Manage teachers and their assignments</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setUploadType('teachers');
                        setUploadDialogOpen(true);
                      }}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Upload
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => toast({ title: "Export", description: "Teacher report exported successfully" })}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Report
                    </Button>
                    <Button 
                      className="bg-gradient-to-r from-primary to-accent"
                      onClick={() => toast({ title: "Add Teacher", description: "Add teacher form coming soon" })}
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Teacher
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
            <div className="grid gap-4">
              {teachers.map((teacher) => (
                <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xl font-bold">
                          {teacher.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{teacher.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {teacher.classes} classes • {teacher.students} students • {teacher.courses} courses
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Avg Performance</p>
                        <p className="text-3xl font-bold text-primary">{teacher.avgPerformance}%</p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => navigate(`/teacher-dashboard?view=${teacher.id}`)}
                      >
                        View Details
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => toast({ title: "Download", description: "Teacher report downloaded" })}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Report
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Course Library
                    </CardTitle>
                    <CardDescription>Manage and assign courses to your students</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/admin/course-creator')}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Course
                    </Button>
                    <Button 
                      onClick={() => setAssignDialogOpen(true)}
                      className="bg-gradient-to-r from-primary to-accent"
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Assign to Students
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Advanced Mathematics', class: 'Grade 10-11', students: 45, status: 'Active' },
                    { title: 'Physics Mastery', class: 'Grade 10', students: 38, status: 'Active' },
                    { title: 'Chemistry Essentials', class: 'Grade 11', students: 52, status: 'Active' },
                    { title: 'Biology Fundamentals', class: 'Grade 10-12', students: 41, status: 'Active' },
                    { title: 'Computer Science', class: 'Grade 11-12', students: 36, status: 'Active' },
                    { title: 'English Literature', class: 'Grade 10-12', students: 67, status: 'Active' },
                  ].map((course, i) => (
                    <Card key={i} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                            <BookOpen className="h-5 w-5 text-white" />
                          </div>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            {course.status}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg mb-1">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{course.class}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {course.students} students
                          </span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => navigate(`/course/${i + 1}`)}
                          >
                            Manage
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-green-500 to-green-400 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Overall Average</p>
                      <p className="text-3xl font-bold">84.5%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Top Performers</p>
                      <p className="text-3xl font-bold">127</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-400 rounded-lg">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Completion Rate</p>
                      <p className="text-3xl font-bold">92%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Students - Overall Ranking</CardTitle>
                <CardDescription>School-wide performance leaderboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Overall Score</TableHead>
                        <TableHead>Courses Completed</TableHead>
                        <TableHead>Badges Earned</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { rank: 1, name: 'Priya Patel', class: 'Grade 10', score: 96, completed: 6, badges: 12 },
                        { rank: 2, name: 'Sneha Reddy', class: 'Grade 11', score: 94, completed: 7, badges: 15 },
                        { rank: 3, name: 'Amit Kumar', class: 'Grade 11', score: 91, completed: 5, badges: 10 },
                        { rank: 4, name: 'Vikram Singh', class: 'Grade 12', score: 89, completed: 6, badges: 11 },
                        { rank: 5, name: 'Rahul Sharma', class: 'Grade 10', score: 87, completed: 5, badges: 9 },
                      ].map((student) => (
                        <TableRow key={student.rank}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {student.rank <= 3 && (
                                <Award className={`h-5 w-5 ${
                                  student.rank === 1 ? 'text-yellow-500' :
                                  student.rank === 2 ? 'text-gray-400' :
                                  'text-amber-600'
                                }`} />
                              )}
                              <span className="font-bold text-lg">#{student.rank}</span>
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold">{student.name}</TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={student.score} className="w-20 h-2" />
                              <span className="font-semibold">{student.score}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{student.completed}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{student.badges} badges</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course-Specific Rankings</CardTitle>
                <CardDescription>Top performers in individual courses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { course: 'Advanced Mathematics', topStudents: [
                      { name: 'Priya Patel', score: 98 },
                      { name: 'Amit Kumar', score: 95 },
                      { name: 'Rahul Sharma', score: 93 }
                    ]},
                    { course: 'Physics Mastery', topStudents: [
                      { name: 'Sneha Reddy', score: 96 },
                      { name: 'Vikram Singh', score: 94 },
                      { name: 'Priya Patel', score: 91 }
                    ]},
                  ].map((courseRank, i) => (
                    <Card key={i} className="bg-gradient-to-br from-primary/5 to-accent/5">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-lg mb-4">{courseRank.course}</h4>
                        <div className="space-y-3">
                          {courseRank.topStudents.map((student, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-background rounded-lg">
                              <div className="flex items-center gap-3">
                                <span className="font-bold text-lg text-muted-foreground">#{idx + 1}</span>
                                <span className="font-semibold">{student.name}</span>
                              </div>
                              <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                                {student.score}%
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">Department Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {departments.map((dept) => (
                <Card key={dept.name} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{dept.name}</CardTitle>
                    <CardDescription>
                      {dept.students} students • {dept.teachers} teachers • {dept.courses} courses
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Average Progress</span>
                          <span className="text-sm font-bold">{dept.avgProgress}%</span>
                        </div>
                        <Progress value={dept.avgProgress} className="h-2" />
                      </div>

                      <Button variant="outline" className="w-full">
                        View Department Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and changes in your institution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'success' ? 'bg-green-500' :
                        activity.type === 'info' ? 'bg-blue-500' :
                        'bg-yellow-500'
                      }`} />
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">by {activity.user}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <BulkUploadDialog 
        open={uploadDialogOpen} 
        onOpenChange={setUploadDialogOpen}
        type={uploadType}
      />
      <CourseAssignmentDialog 
        open={assignDialogOpen}
        onOpenChange={setAssignDialogOpen}
      />
    </div>
  );
}
