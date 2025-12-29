import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, BookOpen, Award, CreditCard, Download, Trophy, BarChart3, Zap, Target, TrendingUp, Star, Sparkles } from 'lucide-react';
import { mockCourses } from '@/data/mockData';
import { getCurrentUser } from '@/lib/auth';
import ProfileLeaderboard from '@/components/ProfileLeaderboard';
import PerformanceReport from '@/components/PerformanceReport';
import { Leaderboard, PerformanceReport as PerformanceReportType } from '@/types/lms';
import GamificationPanel from '@/components/GamificationPanel';
import XPHistory from '@/components/XPHistory';

export default function Profile() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [animatedXP, setAnimatedXP] = useState(0);
  const [animatedLevel, setAnimatedLevel] = useState(1);

  // Gamification stats
  const userXP = 3450;
  const userLevel = 12;
  const userStreak = 7;

  // Animate counters on mount
  useEffect(() => {
    const xpInterval = setInterval(() => {
      setAnimatedXP(prev => {
        if (prev >= userXP) {
          clearInterval(xpInterval);
          return userXP;
        }
        return prev + 50;
      });
    }, 10);

    const levelInterval = setInterval(() => {
      setAnimatedLevel(prev => {
        if (prev >= userLevel) {
          clearInterval(levelInterval);
          return userLevel;
        }
        return prev + 1;
      });
    }, 100);

    return () => {
      clearInterval(xpInterval);
      clearInterval(levelInterval);
    };
  }, []);

  if (!user) {
    navigate('/auth');
    return null;
  }

  const getTierInfo = (level: number) => {
    if (level >= 20) return { name: 'Diamond', color: 'from-cyan-400 via-blue-400 to-purple-500', icon: '💎' };
    if (level >= 15) return { name: 'Platinum', color: 'from-slate-300 via-slate-400 to-slate-500', icon: '🏆' };
    if (level >= 10) return { name: 'Gold', color: 'from-yellow-400 via-amber-500 to-orange-500', icon: '👑' };
    if (level >= 5) return { name: 'Silver', color: 'from-gray-300 via-gray-400 to-gray-500', icon: '⚔️' };
    return { name: 'Bronze', color: 'from-amber-600 via-amber-700 to-amber-800', icon: '🛡️' };
  };

  const tier = getTierInfo(userLevel);

  const enrolledCourses = mockCourses.filter(course => 
    user.enrolledCourses.includes(course.id)
  );

  // Mock leaderboard data
  const mockLeaderboards: Leaderboard[] = enrolledCourses.map(course => ({
    courseId: course.id,
    courseName: course.title,
    students: [
      { userId: user.id, name: user.name, totalScore: 895, completedChapters: 12, averageTime: 1240, rank: 3 },
      { userId: '2', name: 'Alice Johnson', totalScore: 920, completedChapters: 14, averageTime: 1180, rank: 1 },
      { userId: '3', name: 'Bob Smith', totalScore: 910, completedChapters: 13, averageTime: 1320, rank: 2 },
      { userId: '4', name: 'Carol Davis', totalScore: 870, completedChapters: 11, averageTime: 1450, rank: 4 },
      { userId: '5', name: 'David Wilson', totalScore: 845, completedChapters: 10, averageTime: 1580, rank: 5 },
    ]
  }));

  // Mock performance reports
  const mockReports: PerformanceReportType[] = enrolledCourses.map(course => ({
    userId: user.id,
    courseId: course.id,
    subjectReports: course.subjects.slice(0, 2).map((subject, idx) => ({
      subjectId: subject.id,
      subjectName: subject.title,
      averageDifficulty: ['easy', 'medium', 'hard'][idx % 3],
      totalTimeSpent: 3600 + idx * 1200,
      chapterReports: subject.chapters.slice(0, 3).map((chapter, cIdx) => ({
        chapterId: chapter.id,
        chapterName: chapter.title,
        timeSpent: 600 + cIdx * 240,
        questionsAttempted: 30,
        correctAnswers: 24 - cIdx * 2,
        difficultyBreakdown: {
          easy: { attempted: 10, correct: 9 },
          medium: { attempted: 10, correct: 8 - cIdx },
          hard: { attempted: 10, correct: 7 - cIdx }
        }
      }))
    })),
    overallProgress: 75 + Math.floor(Math.random() * 20)
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <Navbar />
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Enhanced Profile Header */}
        <div className="mb-8 animate-fade-in">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-background via-primary/5 to-accent/5 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 animate-pulse" />
            <CardContent className="p-8 relative">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Avatar with Level Badge */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-accent rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
                  <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary via-purple-500 to-accent flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border-4 border-background">
                    <User className="w-16 h-16 text-primary-foreground" />
                  </div>
                  {/* Level Badge */}
                  <div className={`absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center text-white font-bold text-xl shadow-xl border-4 border-background animate-bounce`}>
                    {animatedLevel}
                  </div>
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
                      {user.name}
                    </h1>
                    <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  </div>
                  <p className="text-muted-foreground text-lg mb-3">{user.email}</p>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <Badge className={`bg-gradient-to-r ${tier.color} text-white text-lg px-4 py-1 shadow-lg`}>
                      {tier.icon} {tier.name} Tier
                    </Badge>
                    <Badge className="bg-gradient-to-r from-primary to-accent text-lg px-4 py-1">
                      ⭐ {user.class}
                    </Badge>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                    <CardContent className="p-4 text-center">
                      <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                      <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {animatedXP}
                      </p>
                      <p className="text-xs text-muted-foreground">Total XP</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/5 border-orange-500/20">
                    <CardContent className="p-4 text-center">
                      <Target className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                      <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                        {userStreak}
                      </p>
                      <p className="text-xs text-muted-foreground">Day Streak</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 border-purple-500/20">
                    <CardContent className="p-4 text-center">
                      <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <p className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                        {user.badges?.length || 0}
                      </p>
                      <p className="text-xs text-muted-foreground">Badges</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* XP Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Star className="w-4 h-4 text-primary" />
                    Level {userLevel} Progress
                  </span>
                  <span className="font-semibold text-primary flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {((animatedXP % 1000) / 10).toFixed(1)}%
                  </span>
                </div>
                <div className="relative h-4 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-accent animate-pulse transition-all duration-1000"
                    style={{ width: `${(animatedXP % 1000) / 10}%` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[slide-in-right_2s_ease-in-out_infinite]" />
                </div>
                <p className="text-xs text-muted-foreground text-center mt-1">
                  {1000 - (animatedXP % 1000)} XP to Level {userLevel + 1}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="badges" className="space-y-6">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="badges">
              <Award className="w-4 h-4 mr-2" />
              Badges & Achievements
            </TabsTrigger>
            <TabsTrigger value="certificates">
              <Award className="w-4 h-4 mr-2" />
              Certificates
            </TabsTrigger>
            <TabsTrigger value="leaderboard">
              <Trophy className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="reports">
              <BarChart3 className="w-4 h-4 mr-2" />
              Performance Reports
            </TabsTrigger>
            <TabsTrigger value="courses">
              <BookOpen className="w-4 h-4 mr-2" />
              My Courses
            </TabsTrigger>
            <TabsTrigger value="payments">
              <CreditCard className="w-4 h-4 mr-2" />
              Payments
            </TabsTrigger>
          </TabsList>

          {/* Badges Tab */}
          <TabsContent value="badges" className="space-y-6">
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                  Your Achievements
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  You've earned {user.badges?.length || 0} badges on your learning journey! 🎉
                </p>
              </CardHeader>
              <CardContent>
                {user.badges && user.badges.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {user.badges.map((badge, idx) => (
                      <div 
                        key={badge.id} 
                        className="p-4 border-2 rounded-xl bg-gradient-to-br from-primary/5 to-transparent hover:from-primary/10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 animate-fade-in group"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Award className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold mb-1 text-lg">{badge.name}</h4>
                            <p className="text-xs text-muted-foreground mb-2">
                              {badge.description}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <span>🗓️</span>
                              <span>{new Date(badge.earnedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground mb-2">No badges earned yet</p>
                    <p className="text-sm text-muted-foreground">
                      Complete lessons and tests to earn your first badge!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-6">
            {user.certificates && user.certificates.length > 0 ? (
              <div className="grid gap-6">
                {user.certificates.map((cert, idx) => (
                  <Card 
                    key={cert.id} 
                    className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 animate-fade-in"
                    style={{ animationDelay: `${idx * 0.15}s` }}
                  >
                    <CardContent className="p-0">
                      {/* Certificate Design */}
                      <div className="relative bg-gradient-to-br from-primary/10 via-purple-500/5 to-pink-500/5 p-8 md:p-12 border-b-4 border-primary overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />
                        
                        <div className="absolute top-4 right-4">
                          <Award className="w-20 h-20 text-primary/10" />
                        </div>
                        
                        <div className="text-center space-y-4 relative z-10">
                          <div className="inline-block animate-bounce">
                            <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                          </div>
                          
                          <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3 font-semibold">
                              Certificate of Completion
                            </p>
                            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                              {cert.courseName}
                            </h3>
                            <div className="space-y-2">
                              <p className="text-muted-foreground">
                                This certifies that
                              </p>
                              <p className="text-2xl font-bold text-foreground">
                                {user.name}
                              </p>
                              <p className="text-muted-foreground">
                                has successfully completed the course with distinction
                              </p>
                            </div>
                          </div>
                          
                          <div className="pt-6 mt-6 border-t border-border/50">
                            <p className="text-sm text-muted-foreground mb-1">
                              Issued on {new Date(cert.issuedAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                            <p className="text-xs text-muted-foreground font-mono">
                              Certificate ID: {cert.id.toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-card flex justify-between items-center">
                        <Badge variant="secondary" className="text-xs">
                          ✓ Verified Certificate
                        </Badge>
                        <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-16 text-center">
                  <Award className="w-20 h-20 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No certificates yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Complete courses to earn your first certificate!
                  </p>
                  <Button onClick={() => navigate('/courses')}>
                    Browse Courses
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* XP History Tab */}
          <TabsContent value="xp-history" className="mt-6">
            <XPHistory 
              transactions={user.xpHistory || [
                {
                  id: '1',
                  amount: 500,
                  reason: 'Completed Web Development Course',
                  date: new Date('2024-01-15'),
                },
                {
                  id: '2',
                  amount: 300,
                  reason: 'Achieved 7-day streak',
                  date: new Date('2024-01-20'),
                },
                {
                  id: '3',
                  amount: -1000,
                  reason: 'Purchase discount',
                  date: new Date('2024-01-25'),
                  orderTotal: 5000,
                },
                {
                  id: '4',
                  amount: 750,
                  reason: 'Top 3 in leaderboard',
                  date: new Date('2024-02-01'),
                },
                {
                  id: '5',
                  amount: 200,
                  reason: 'Perfect score on quiz',
                  date: new Date('2024-02-05'),
                },
              ]}
            />
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <ProfileLeaderboard leaderboards={mockLeaderboards} />
          </TabsContent>

          {/* Performance Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <PerformanceReport reports={mockReports} />
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            {enrolledCourses.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">You haven't enrolled in any courses yet</p>
                  <Button onClick={() => navigate('/courses')}>Browse Courses</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {enrolledCourses.map(course => (
                  <Card key={course.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{course.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
                        </div>
                        <Button onClick={() => navigate(`/course/${course.id}`)}>
                          Continue
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">0%</span>
                        </div>
                        <Progress value={0} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="certificates" className="space-y-6">
            {user.badges && user.badges.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Badges & Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {user.badges.map((badge) => (
                      <div 
                        key={badge.id} 
                        className="p-4 border rounded-lg bg-gradient-to-br from-primary/5 to-transparent hover:from-primary/10 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Award className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold mb-1">{badge.name}</h4>
                            <p className="text-xs text-muted-foreground mb-2">
                              {badge.description}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(badge.earnedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardContent className="py-12 text-center">
                <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No payment history</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
