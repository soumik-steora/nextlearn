import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Target, TrendingUp, Award, BookOpen, CheckCircle, Circle, Lock, ArrowRight, ArrowLeft } from 'lucide-react';

type CareerGoal = {
  id: string;
  title: string;
  description: string;
  progress: number;
  requiredSkills: string[];
  completedSkills: string[];
  recommendedCourses: string[];
};

type LearningPath = {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: PathStep[];
  completedSteps: number;
};

type PathStep = {
  id: string;
  title: string;
  type: 'course' | 'project' | 'assessment';
  status: 'completed' | 'in-progress' | 'locked';
};

type SkillGap = {
  skill: string;
  currentLevel: number;
  targetLevel: number;
  recommendedActions: string[];
};

export default function CareerPathways() {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState<string>('1');

  const careerGoals: CareerGoal[] = [
    {
      id: '1',
      title: 'Full Stack Developer',
      description: 'Master both frontend and backend development',
      progress: 65,
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'Databases', 'DevOps', 'System Design'],
      completedSkills: ['JavaScript', 'React', 'Node.js', 'Databases'],
      recommendedCourses: ['Advanced Node.js', 'System Design Fundamentals', 'DevOps Essentials']
    },
    {
      id: '2',
      title: 'Data Scientist',
      description: 'Analyze data and build ML models',
      progress: 40,
      requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'Data Visualization', 'SQL'],
      completedSkills: ['Python', 'SQL'],
      recommendedCourses: ['Statistics for Data Science', 'Machine Learning Bootcamp', 'Advanced Data Visualization']
    }
  ];

  const learningPaths: LearningPath[] = [
    {
      id: '1',
      title: 'Full Stack Development Mastery',
      description: 'Complete path from basics to advanced full-stack development',
      duration: '8 months',
      difficulty: 'Intermediate',
      completedSteps: 4,
      steps: [
        { id: '1', title: 'JavaScript Fundamentals', type: 'course', status: 'completed' },
        { id: '2', title: 'React Basics', type: 'course', status: 'completed' },
        { id: '3', title: 'Build a Portfolio Site', type: 'project', status: 'completed' },
        { id: '4', title: 'Advanced React Patterns', type: 'course', status: 'completed' },
        { id: '5', title: 'Node.js & Express', type: 'course', status: 'in-progress' },
        { id: '6', title: 'Database Design', type: 'course', status: 'locked' },
        { id: '7', title: 'Full Stack Project', type: 'project', status: 'locked' },
        { id: '8', title: 'Final Assessment', type: 'assessment', status: 'locked' }
      ]
    }
  ];

  const skillGaps: SkillGap[] = [
    {
      skill: 'DevOps',
      currentLevel: 0,
      targetLevel: 75,
      recommendedActions: [
        'Complete "DevOps Essentials" course',
        'Set up CI/CD pipeline for a personal project',
        'Learn Docker and Kubernetes basics'
      ]
    },
    {
      skill: 'System Design',
      currentLevel: 20,
      targetLevel: 80,
      recommendedActions: [
        'Study "System Design Fundamentals"',
        'Practice with mock interview problems',
        'Build a scalable application'
      ]
    },
    {
      skill: 'Node.js',
      currentLevel: 60,
      targetLevel: 90,
      recommendedActions: [
        'Complete "Advanced Node.js" course',
        'Build microservices architecture',
        'Learn about performance optimization'
      ]
    }
  ];

  const currentGoal = careerGoals.find(g => g.id === selectedGoal) || careerGoals[0];

  const getStepIcon = (status: PathStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-primary" />;
      case 'in-progress':
        return <Circle className="h-5 w-5 text-primary fill-primary" />;
      case 'locked':
        return <Lock className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-500';
      case 'Intermediate':
        return 'text-yellow-500';
      case 'Advanced':
        return 'text-red-500';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto p-6 max-w-6xl space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Career Pathways</h1>
            <p className="text-muted-foreground mt-1">Plan your learning journey and achieve your career goals</p>
          </div>
        </div>

      {/* Career Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Career Goals
          </CardTitle>
          <CardDescription>Set and track your professional objectives</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {careerGoals.map((goal) => (
              <Card
                key={goal.id}
                className={`cursor-pointer transition-all ${
                  selectedGoal === goal.id ? 'border-2 border-primary' : 'hover:border-primary/50'
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{goal.title}</h3>
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      </div>
                      <Badge variant="secondary">{goal.progress}% Complete</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{goal.completedSkills.length} of {goal.requiredSkills.length} skills</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Required Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {goal.requiredSkills.map((skill) => (
                          <Badge
                            key={skill}
                            variant={goal.completedSkills.includes(skill) ? 'default' : 'outline'}
                          >
                            {goal.completedSkills.includes(skill) && (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Path */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Recommended Learning Path
          </CardTitle>
          <CardDescription>Follow this structured path to achieve your goal</CardDescription>
        </CardHeader>
        <CardContent>
          {learningPaths.map((path) => (
            <div key={path.id} className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{path.title}</h3>
                  <p className="text-sm text-muted-foreground">{path.description}</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className={getDifficultyColor(path.difficulty)}>
                    {path.difficulty}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">{path.duration}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-medium">{path.completedSteps} of {path.steps.length} steps</span>
                </div>
                <Progress value={(path.completedSteps / path.steps.length) * 100} className="h-2" />
              </div>

              <Separator />

              <div className="space-y-3">
                {path.steps.map((step, index) => (
                  <div key={step.id} className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                      {getStepIcon(step.status)}
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Step {index + 1}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {step.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${step.status === 'locked' ? 'text-muted-foreground' : ''}`}>
                        {step.title}
                      </p>
                    </div>
                    {step.status === 'in-progress' && (
                      <Button size="sm">
                        Continue
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Skill Gap Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Skill Gap Analysis
          </CardTitle>
          <CardDescription>Identify and bridge gaps to reach your target level</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {skillGaps.map((gap) => (
              <div key={gap.skill} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{gap.skill}</h4>
                  <Badge variant="outline">
                    Gap: {gap.targetLevel - gap.currentLevel}%
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current: {gap.currentLevel}%</span>
                    <span className="text-muted-foreground">Target: {gap.targetLevel}%</span>
                  </div>
                  <div className="relative">
                    <Progress value={gap.targetLevel} className="h-2 opacity-30" />
                    <Progress
                      value={gap.currentLevel}
                      className="h-2 absolute top-0 left-0"
                    />
                  </div>
                </div>

                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm font-medium mb-2">Recommended Actions:</p>
                  <ul className="space-y-1">
                    {gap.recommendedActions.map((action, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <Award className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
