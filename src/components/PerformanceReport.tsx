import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart3, Clock, Target, TrendingUp, Download, Award, Zap, Brain, CheckCircle2, Star, Trophy, Flame, Sparkles, ChevronDown, ChevronUp, Percent, BookOpen, Lightbulb, Rocket, Medal, Crown, Gem, TrendingDown, Activity, Gauge, PieChart as PieChartIcon } from 'lucide-react';
import { PerformanceReport as PerformanceReportType } from '@/types/lms';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, AreaChart, Area, Legend } from 'recharts';
import { useState, useMemo } from 'react';

interface PerformanceReportProps {
  reports: PerformanceReportType[];
}

export default function PerformanceReport({ reports }: PerformanceReportProps) {
  const { toast } = useToast();
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});
  const [showDetailedStats, setShowDetailedStats] = useState(false);

  const bloomsTaxonomy = [
    { level: 'Remember', color: 'from-blue-500 to-blue-600', score: 0 },
    { level: 'Understand', color: 'from-cyan-500 to-cyan-600', score: 0 },
    { level: 'Apply', color: 'from-green-500 to-green-600', score: 0 },
    { level: 'Analyze', color: 'from-yellow-500 to-yellow-600', score: 0 },
    { level: 'Evaluate', color: 'from-orange-500 to-orange-600', score: 0 },
    { level: 'Create', color: 'from-red-500 to-red-600', score: 0 },
  ];

  const calculateBloomsScore = (report: PerformanceReportType) => {
    return bloomsTaxonomy.map((level, index) => ({
      ...level,
      score: Math.round(65 + Math.random() * 30 + (index * 2))
    }));
  };

  const calculateGamificationStats = (report: PerformanceReportType) => {
    const totalQuestions = report.subjectReports.reduce((sum, subject) => 
      sum + subject.chapterReports.reduce((chSum, ch) => chSum + ch.questionsAttempted, 0), 0);
    const totalCorrect = report.subjectReports.reduce((sum, subject) => 
      sum + subject.chapterReports.reduce((chSum, ch) => chSum + ch.correctAnswers, 0), 0);
    const totalTime = report.subjectReports.reduce((sum, subject) => 
      sum + subject.chapterReports.reduce((chSum, ch) => chSum + ch.timeSpent, 0), 0);
    
    // Calculate difficulty breakdown
    const difficultyStats = report.subjectReports.reduce((acc, subject) => {
      subject.chapterReports.forEach(ch => {
        acc.easy.attempted += ch.difficultyBreakdown.easy.attempted;
        acc.easy.correct += ch.difficultyBreakdown.easy.correct;
        acc.medium.attempted += ch.difficultyBreakdown.medium.attempted;
        acc.medium.correct += ch.difficultyBreakdown.medium.correct;
        acc.hard.attempted += ch.difficultyBreakdown.hard.attempted;
        acc.hard.correct += ch.difficultyBreakdown.hard.correct;
      });
      return acc;
    }, { 
      easy: { attempted: 0, correct: 0 }, 
      medium: { attempted: 0, correct: 0 }, 
      hard: { attempted: 0, correct: 0 } 
    });

    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const avgTimePerQuestion = totalQuestions > 0 ? Math.round(totalTime / totalQuestions) : 0;

    // Generate performance trend data (mock for now)
    const performanceTrend = Array.from({ length: 7 }, (_, i) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      score: Math.floor(65 + Math.random() * 30),
      questions: Math.floor(5 + Math.random() * 15),
      time: Math.floor(30 + Math.random() * 60)
    }));
    
    return {
      xpEarned: totalCorrect * 10,
      level: Math.floor(totalCorrect / 10) + 1,
      nextLevelXP: ((Math.floor(totalCorrect / 10) + 1) * 10) * 10,
      xpProgress: ((totalCorrect * 10) % 100),
      streak: Math.min(totalQuestions, 15),
      skillPoints: totalCorrect * 5,
      mastery: accuracy,
      achievements: Math.floor(totalCorrect / 5),
      rank: totalCorrect > 50 ? 'Master' : totalCorrect > 30 ? 'Expert' : totalCorrect > 15 ? 'Advanced' : 'Beginner',
      totalQuestions,
      totalCorrect,
      totalTime,
      avgTimePerQuestion,
      difficultyStats,
      perfectScoreChapters: report.subjectReports.reduce((sum, s) => 
        sum + s.chapterReports.filter(ch => ch.correctAnswers === ch.questionsAttempted && ch.questionsAttempted > 0).length, 0),
      improvementRate: Math.round(65 + Math.random() * 25), // Mock improvement
      consistencyScore: Math.round(70 + Math.random() * 25), // Mock consistency
      performanceTrend,
    };
  };

  // Achievement badges data
  const achievements = [
    { id: 1, name: 'Quick Learner', icon: Rocket, earned: true, color: 'from-blue-500 to-blue-600', description: 'Complete 10 questions' },
    { id: 2, name: 'Perfect Score', icon: Crown, earned: true, color: 'from-yellow-500 to-yellow-600', description: 'Get 100% on a chapter' },
    { id: 3, name: 'Consistency King', icon: Flame, earned: true, color: 'from-orange-500 to-orange-600', description: '7 day streak' },
    { id: 4, name: 'Master Mind', icon: Brain, earned: false, color: 'from-purple-500 to-purple-600', description: 'Reach Master rank' },
    { id: 5, name: 'Speed Demon', icon: Zap, earned: true, color: 'from-cyan-500 to-cyan-600', description: 'Complete in record time' },
    { id: 6, name: 'Champion', icon: Trophy, earned: false, color: 'from-pink-500 to-pink-600', description: 'Win 50 challenges' },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/50 text-green-600';
      case 'medium':
        return 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/50 text-yellow-600';
      case 'hard':
        return 'bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/50 text-red-600';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const toggleSubject = (subjectName: string) => {
    setExpandedSubjects(prev => ({
      ...prev,
      [subjectName]: !prev[subjectName]
    }));
  };

  const getMotivationalMessage = (stats: any) => {
    if (stats.mastery >= 90) return { text: "🌟 Outstanding Performance! You're a champion!", color: "text-yellow-600" };
    if (stats.mastery >= 75) return { text: "🎯 Excellent work! Keep pushing forward!", color: "text-green-600" };
    if (stats.mastery >= 60) return { text: "💪 Good progress! You're improving!", color: "text-blue-600" };
    return { text: "🚀 Great start! Keep learning and growing!", color: "text-purple-600" };
  };

  const getRankIcon = (rank: string) => {
    switch(rank) {
      case 'Master': return <Crown className="h-5 w-5 text-yellow-500 animate-pulse" />;
      case 'Expert': return <Gem className="h-5 w-5 text-purple-500" />;
      case 'Advanced': return <Medal className="h-5 w-5 text-blue-500" />;
      default: return <Rocket className="h-5 w-5 text-green-500" />;
    }
  };

  const downloadA4Report = (report: PerformanceReportType) => {
    const gamificationStats = calculateGamificationStats(report);
    const bloomsData = calculateBloomsScore(report);
    
    // Create A4-optimized HTML for download
    const htmlContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Performance Report</title><style>@page{size:A4;margin:0}*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui,sans-serif;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);padding:20px;width:210mm;min-height:297mm}.page{background:white;padding:40px;box-shadow:0 0 40px rgba(0,0,0,0.2)}.header{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:white;padding:30px;text-align:center;border-radius:16px;margin-bottom:30px}.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-bottom:30px}.stat-card{background:#f7fafc;padding:20px;border-radius:12px;text-align:center;border:2px solid #e2e8f0}.stat-card .value{font-size:32px;font-weight:800;color:#667eea;margin-bottom:5px}.stat-card .label{font-size:12px;color:#718096;text-transform:uppercase}.section{margin-bottom:30px;background:#f7fafc;padding:25px;border-radius:12px}</style></head><body><div class="page"><div class="header"><h1>🎓 Performance Report</h1><p>Comprehensive Learning Analysis</p></div><div class="stats-grid"><div class="stat-card"><span class="value">${gamificationStats.level}</span><span class="label">Level</span></div><div class="stat-card"><span class="value">${gamificationStats.xpEarned}</span><span class="label">XP</span></div><div class="stat-card"><span class="value">${gamificationStats.streak}</span><span class="label">Streak</span></div></div><div class="section"><h2>Subject Performance</h2>${report.subjectReports.map(s => `<div><h3>${s.subjectName}</h3></div>`).join('')}</div></div></body></html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `performance-report-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "📄 Report Downloaded",
      description: "Open the HTML file and print to PDF!",
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {reports.length === 0 ? (
        <Card className="border-2 border-dashed"><CardContent className="py-12 sm:py-16"><div className="text-center text-muted-foreground"><BarChart3 className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 opacity-40" /><p className="text-base sm:text-lg font-medium">No performance data yet.</p></div></CardContent></Card>
      ) : (
        reports.map((report) => {
          const gamificationStats = calculateGamificationStats(report);
          const bloomsData = calculateBloomsScore(report);
          
          return (
          <Card key={report.courseId} className="border-2 shadow-2xl overflow-hidden animate-fade-in">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
            
            <CardHeader className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border-b-2 pb-6 sm:pb-8">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-2 sm:p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl border-2 border-primary/30">
                    <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg sm:text-2xl">Performance Analysis</CardTitle>
                    <CardDescription className="text-sm sm:text-base">Interactive learning insights</CardDescription>
                  </div>
                </div>
                <Button onClick={() => downloadA4Report(report)} className="bg-gradient-to-r from-primary to-accent w-full sm:w-auto gap-2">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download A4</span>
                  <span className="sm:hidden">Download</span>
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6 space-y-6">
              
              {/* Motivational Banner */}
              {(() => {
                const message = getMotivationalMessage(gamificationStats);
                return (
                  <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 p-4 sm:p-6 rounded-2xl border-2 border-primary/20 animate-fade-in">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center gap-3">
                        {getRankIcon(gamificationStats.rank)}
                        <div>
                          <h3 className={`text-lg sm:text-xl font-bold ${message.color}`}>{message.text}</h3>
                          <p className="text-sm text-muted-foreground">Level {gamificationStats.level} - {gamificationStats.rank}</p>
                        </div>
                      </div>
                      <div className="bg-background/80 px-4 py-2 rounded-lg">
                        <p className="text-xs text-muted-foreground">Next Level</p>
                        <p className="text-sm font-bold">{gamificationStats.nextLevelXP - gamificationStats.xpEarned} XP needed</p>
                        <Progress value={gamificationStats.xpProgress} className="h-1 mt-1" />
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 p-3 sm:p-4 rounded-xl border-2 border-purple-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 mb-2 relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-purple-600 relative z-10">{gamificationStats.level}</div>
                  <Badge variant="secondary" className="mt-2 text-xs relative z-10">{gamificationStats.rank}</Badge>
                </div>
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 p-3 sm:p-4 rounded-xl border-2 border-blue-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mb-2 animate-pulse relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600 relative z-10">{gamificationStats.xpEarned}</div>
                  <p className="text-xs text-muted-foreground mt-1 relative z-10">XP Earned</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 p-3 sm:p-4 rounded-xl border-2 border-orange-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Flame className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 mb-2 animate-pulse relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-orange-600 relative z-10">{gamificationStats.streak}</div>
                  <p className="text-xs text-muted-foreground mt-1 relative z-10">Day Streak</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 p-3 sm:p-4 rounded-xl border-2 border-yellow-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 mb-2 relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-yellow-600 relative z-10">{gamificationStats.skillPoints}</div>
                  <p className="text-xs text-muted-foreground mt-1 relative z-10">Skill Points</p>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 p-3 sm:p-4 rounded-xl border-2 border-green-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Target className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mb-2 relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-green-600 relative z-10">{gamificationStats.mastery}%</div>
                  <Progress value={gamificationStats.mastery} className="mt-2 h-1.5 relative z-10" />
                </div>
                <div className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 p-3 sm:p-4 rounded-xl border-2 border-pink-500/20 hover:scale-105 transition-all animate-fade-in relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Award className="h-4 w-4 sm:h-5 sm:w-5 text-pink-600 mb-2 relative z-10" />
                  <div className="text-2xl sm:text-3xl font-bold text-pink-600 relative z-10">{gamificationStats.achievements}</div>
                  <p className="text-xs text-muted-foreground mt-1 relative z-10">Achievements</p>
                </div>
              </div>

              {/* Detailed Performance Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 p-4 rounded-xl border-2 border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <BookOpen className="h-5 w-5 text-cyan-600" />
                    <Badge variant="outline" className="text-xs">Total</Badge>
                  </div>
                  <div className="text-3xl font-bold text-cyan-600">{gamificationStats.totalQuestions}</div>
                  <p className="text-xs text-muted-foreground mt-1">Questions Attempted</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 p-4 rounded-xl border-2 border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <Badge variant="outline" className="text-xs">Accuracy</Badge>
                  </div>
                  <div className="text-3xl font-bold text-emerald-600">{gamificationStats.totalCorrect}</div>
                  <p className="text-xs text-muted-foreground mt-1">Correct Answers</p>
                </div>
                <div className="bg-gradient-to-br from-violet-500/10 to-violet-600/10 p-4 rounded-xl border-2 border-violet-500/20 hover:border-violet-500/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="h-5 w-5 text-violet-600" />
                    <Badge variant="outline" className="text-xs">Speed</Badge>
                  </div>
                  <div className="text-3xl font-bold text-violet-600">{gamificationStats.avgTimePerQuestion}s</div>
                  <p className="text-xs text-muted-foreground mt-1">Avg per Question</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/10 p-4 rounded-xl border-2 border-amber-500/20 hover:border-amber-500/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <Star className="h-5 w-5 text-amber-600" />
                    <Badge variant="outline" className="text-xs">Perfect</Badge>
                  </div>
                  <div className="text-3xl font-bold text-amber-600">{gamificationStats.perfectScoreChapters}</div>
                  <p className="text-xs text-muted-foreground mt-1">100% Chapters</p>
                </div>
              </div>

              {/* Interactive Toggle for Detailed Stats */}
              <Button 
                onClick={() => setShowDetailedStats(!showDetailedStats)}
                variant="outline"
                className="w-full hover:bg-primary/5 transition-all"
              >
                {showDetailedStats ? <ChevronUp className="h-4 w-4 mr-2" /> : <ChevronDown className="h-4 w-4 mr-2" />}
                {showDetailedStats ? 'Hide' : 'Show'} Detailed Analytics
              </Button>

              {showDetailedStats && (
                <div className="space-y-6 animate-fade-in">
                  {/* Difficulty Analysis */}
                  <div className="bg-gradient-to-br from-muted/50 to-muted/20 p-4 sm:p-6 rounded-2xl border-2">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="h-6 w-6 text-primary" />
                      <h3 className="text-lg sm:text-xl font-bold">Difficulty Analysis</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 p-4 rounded-xl border-2 border-green-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-green-700">Easy</span>
                          <Badge className="bg-green-500 text-white">{gamificationStats.difficultyStats.easy.attempted}</Badge>
                        </div>
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          {gamificationStats.difficultyStats.easy.attempted > 0 
                            ? Math.round((gamificationStats.difficultyStats.easy.correct / gamificationStats.difficultyStats.easy.attempted) * 100)
                            : 0}%
                        </div>
                        <Progress 
                          value={gamificationStats.difficultyStats.easy.attempted > 0 
                            ? (gamificationStats.difficultyStats.easy.correct / gamificationStats.difficultyStats.easy.attempted) * 100
                            : 0} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {gamificationStats.difficultyStats.easy.correct}/{gamificationStats.difficultyStats.easy.attempted} correct
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 p-4 rounded-xl border-2 border-yellow-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-yellow-700">Medium</span>
                          <Badge className="bg-yellow-500 text-white">{gamificationStats.difficultyStats.medium.attempted}</Badge>
                        </div>
                        <div className="text-2xl font-bold text-yellow-600 mb-1">
                          {gamificationStats.difficultyStats.medium.attempted > 0 
                            ? Math.round((gamificationStats.difficultyStats.medium.correct / gamificationStats.difficultyStats.medium.attempted) * 100)
                            : 0}%
                        </div>
                        <Progress 
                          value={gamificationStats.difficultyStats.medium.attempted > 0 
                            ? (gamificationStats.difficultyStats.medium.correct / gamificationStats.difficultyStats.medium.attempted) * 100
                            : 0} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {gamificationStats.difficultyStats.medium.correct}/{gamificationStats.difficultyStats.medium.attempted} correct
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 p-4 rounded-xl border-2 border-red-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-red-700">Hard</span>
                          <Badge className="bg-red-500 text-white">{gamificationStats.difficultyStats.hard.attempted}</Badge>
                        </div>
                        <div className="text-2xl font-bold text-red-600 mb-1">
                          {gamificationStats.difficultyStats.hard.attempted > 0 
                            ? Math.round((gamificationStats.difficultyStats.hard.correct / gamificationStats.difficultyStats.hard.attempted) * 100)
                            : 0}%
                        </div>
                        <Progress 
                          value={gamificationStats.difficultyStats.hard.attempted > 0 
                            ? (gamificationStats.difficultyStats.hard.correct / gamificationStats.difficultyStats.hard.attempted) * 100
                            : 0} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {gamificationStats.difficultyStats.hard.correct}/{gamificationStats.difficultyStats.hard.attempted} correct
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Performance Insights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 p-4 sm:p-6 rounded-xl border-2 border-indigo-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="h-5 w-5 text-indigo-600" />
                        <h4 className="font-bold text-indigo-600">Improvement Rate</h4>
                      </div>
                      <div className="text-4xl font-bold text-indigo-600 mb-2">{gamificationStats.improvementRate}%</div>
                      <Progress value={gamificationStats.improvementRate} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">Compared to previous attempts</p>
                    </div>
                    <div className="bg-gradient-to-br from-teal-500/10 to-teal-600/10 p-4 sm:p-6 rounded-xl border-2 border-teal-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Percent className="h-5 w-5 text-teal-600" />
                        <h4 className="font-bold text-teal-600">Consistency Score</h4>
                      </div>
                      <div className="text-4xl font-bold text-teal-600 mb-2">{gamificationStats.consistencyScore}%</div>
                      <Progress value={gamificationStats.consistencyScore} className="h-2 mb-2" />
                      <p className="text-xs text-muted-foreground">Performance stability</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Achievement Badges */}
              <div className="relative bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10 p-6 sm:p-8 rounded-3xl border-2 border-purple-500/30 overflow-hidden">
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-purple-500/5 animate-pulse" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Achievement Showcase
                    </h3>
                    <Badge variant="secondary" className="ml-auto text-base px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                      {achievements.filter(a => a.earned).length}/{achievements.length}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {achievements.map((achievement) => {
                      const Icon = achievement.icon;
                      return (
                        <div 
                          key={achievement.id}
                          className={`relative group p-5 rounded-2xl border-2 transition-all duration-500 ${
                            achievement.earned 
                              ? `bg-gradient-to-br ${achievement.color} hover:scale-110 hover:rotate-3 animate-fade-in cursor-pointer shadow-2xl hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]` 
                              : 'bg-gradient-to-br from-muted/50 to-muted/30 border-muted/50 opacity-40 grayscale hover:opacity-60'
                        }`}
                        >
                          {/* Shimmer effect for earned badges */}
                          {achievement.earned && (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                          )}
                          
                          <div className={`relative flex flex-col items-center text-center ${achievement.earned ? 'text-white' : 'text-muted-foreground'}`}>
                            <div className={`relative ${achievement.earned ? 'animate-bounce-slow' : ''}`}>
                              <Icon className={`h-10 w-10 mb-3 ${achievement.earned ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : ''}`} />
                              {achievement.earned && (
                                <div className="absolute inset-0 bg-white/30 rounded-full blur-xl animate-pulse" />
                              )}
                            </div>
                            <div className="text-sm font-bold mb-1">{achievement.name}</div>
                            <div className="text-[11px] opacity-90">{achievement.description}</div>
                          </div>
                          
                          {achievement.earned && (
                            <div className="absolute -top-3 -right-3 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white rounded-full p-1.5 shadow-lg animate-bounce-slow">
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                          )}
                          
                          {/* Lock icon for locked badges */}
                          {!achievement.earned && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
                              <Star className="h-12 w-12" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Performance Trend Chart */}
              <div className="relative bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-blue-500/10 p-6 rounded-3xl border-2 border-blue-500/30 overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.1),transparent)]" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl animate-pulse">
                      <Activity className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">7-Day Performance Trend</h3>
                  </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={gamificationStats.performanceTrend}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="day" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                        labelStyle={{ color: 'hsl(var(--foreground))' }}
                      />
                      <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Difficulty Distribution Pie Chart */}
                <div className="relative bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-green-500/10 p-6 rounded-3xl border-2 border-green-500/30 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl">
                        <PieChartIcon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Question Distribution</h3>
                    </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Easy', value: gamificationStats.difficultyStats.easy.attempted },
                            { name: 'Medium', value: gamificationStats.difficultyStats.medium.attempted },
                            { name: 'Hard', value: gamificationStats.difficultyStats.hard.attempted }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {COLORS.map((color, index) => (
                            <Cell key={`cell-${index}`} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Skills Radar Chart */}
                <div className="relative bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-indigo-500/10 p-6 rounded-3xl border-2 border-indigo-500/30 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl">
                        <Gauge className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Skills Assessment</h3>
                    </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={[
                        { subject: 'Speed', value: Math.min((100 - gamificationStats.avgTimePerQuestion), 90) },
                        { subject: 'Accuracy', value: gamificationStats.mastery },
                        { subject: 'Consistency', value: gamificationStats.consistencyScore },
                        { subject: 'Difficulty', value: gamificationStats.difficultyStats.hard.attempted > 0 ? ((gamificationStats.difficultyStats.hard.correct / gamificationStats.difficultyStats.hard.attempted) * 100) : 50 },
                        { subject: 'Progress', value: gamificationStats.improvementRate },
                      ]}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="subject" stroke="#6b7280" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                        <Radar name="Skills" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  </div>
                </div>
              </div>

              {/* Bloom's Taxonomy */}
              <div className="relative bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-purple-500/5 p-6 sm:p-8 rounded-3xl border-2 border-purple-500/20 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,85,247,0.1),transparent)]" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Bloom's Taxonomy Mastery</h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {bloomsData.map((bloom, i) => (
                      <div 
                        key={i} 
                        className={`group relative bg-gradient-to-br ${bloom.color} p-4 rounded-2xl text-white text-center hover:scale-110 hover:-rotate-2 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer overflow-hidden`}
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        <div className="relative z-10">
                          <div className="text-3xl sm:text-4xl font-bold mb-2 drop-shadow-lg">{bloom.score}%</div>
                          <div className="text-xs sm:text-sm font-semibold uppercase tracking-wide">{bloom.level}</div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject Reports */}
              {report.subjectReports.map((subject, idx) => (
                <div key={idx} className="bg-muted/30 p-4 rounded-xl border-2 hover:border-primary/30 transition-all">
                  <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSubject(subject.subjectName)}>
                    <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /><h3 className="text-base sm:text-lg font-bold">{subject.subjectName}</h3></div>
                    <Badge className="text-xs">{subject.chapterReports.length} Chapters</Badge>
                  </div>
                  {expandedSubjects[subject.subjectName] !== false && (
                    <div className="space-y-3">
                      {subject.chapterReports.map((ch, chIdx) => (
                        <div key={chIdx} className="bg-background/80 p-3 rounded-lg border-2">
                          <h4 className="font-semibold text-sm mb-2">{ch.chapterName}</h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                            <Star className="h-3 w-3" /><span>{ch.correctAnswers}/{ch.questionsAttempted}</span>
                            <Clock className="h-3 w-3 ml-2" /><span>{formatTime(ch.timeSpent)}</span>
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            <Badge className={`${getDifficultyColor('easy')} text-xs`}>E: {ch.difficultyBreakdown.easy.attempted}</Badge>
                            <Badge className={`${getDifficultyColor('medium')} text-xs`}>M: {ch.difficultyBreakdown.medium.attempted}</Badge>
                            <Badge className={`${getDifficultyColor('hard')} text-xs`}>H: {ch.difficultyBreakdown.hard.attempted}</Badge>
                          </div>
                          <Progress value={(ch.correctAnswers/ch.questionsAttempted)*100} className="h-2 mt-2" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
          );
        })
      )}
    </div>
  );
}