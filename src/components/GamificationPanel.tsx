import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Trophy, Flame, Star, Target, Award, Zap, Sparkles, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface GamificationPanelProps {
  xp: number;
  level: number;
  streak: number;
  badges: string[];
}

export default function GamificationPanel({ xp, level, streak, badges }: GamificationPanelProps) {
  const xpToNextLevel = level * 1000;
  const xpProgress = (xp % 1000) / 10;
  const [hoveredBadge, setHoveredBadge] = useState<number | null>(null);

  const milestones = [
    { level: 5, reward: '🎯 Focus Master' },
    { level: 10, reward: '🏆 Champion' },
    { level: 15, reward: '💎 Elite Learner' },
    { level: 20, reward: '👑 Legend' },
  ];

  const nextMilestone = milestones.find(m => m.level > level) || milestones[milestones.length - 1];

  return (
    <div className="space-y-4">
      {/* Enhanced Level & XP Card */}
      <Card className="bg-gradient-to-br from-primary/20 via-purple-500/10 to-accent/20 border-2 border-primary/30 hover:scale-[1.02] hover:border-primary/50 transition-all duration-300 animate-fade-in relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 animate-pulse" />
        <CardHeader className="pb-3 relative">
          <CardTitle className="text-base flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary animate-pulse" />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">
                Level & Progress
              </span>
            </span>
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-md animate-pulse" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary via-purple-500 to-accent flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-xl border-2 border-background">
                  {level}
                </div>
              </div>
              <div>
                <p className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Level {level}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Star className="w-3 h-3 text-primary" />
                  {xp} XP
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Next Milestone</p>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                {nextMilestone.reward}
              </Badge>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Progress to Level {level + 1}
              </span>
              <span className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {Math.floor(xpProgress)}%
              </span>
            </div>
            <div className="relative h-3 bg-secondary/50 rounded-full overflow-hidden border border-primary/20">
              <div 
                className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-accent transition-all duration-700 ease-out"
                style={{ width: `${xpProgress}%` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[slide-in-right_2s_ease-in-out_infinite]" />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {1000 - (xp % 1000)} XP until next level
            </p>
          </div>

          {/* Milestone Indicators */}
          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-primary/10">
            {milestones.map((milestone, idx) => (
              <div 
                key={idx}
                className={`text-center p-2 rounded-lg transition-all duration-300 ${
                  level >= milestone.level 
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20 scale-105' 
                    : 'bg-secondary/30 opacity-50'
                }`}
              >
                <p className="text-xs font-bold">{milestone.reward}</p>
                <p className="text-[10px] text-muted-foreground">Lv.{milestone.level}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Streak Card */}
      <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border-2 border-orange-500/30 hover:scale-[1.02] hover:border-orange-500/50 transition-all duration-300 animate-fade-in relative overflow-hidden group" style={{ animationDelay: '100ms' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-red-500/5 to-orange-500/10 animate-pulse" />
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl group-hover:bg-orange-500/30 transition-colors" />
        <CardHeader className="pb-3 relative">
          <CardTitle className="text-base flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent font-bold">
              Daily Streak
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-full blur-lg animate-pulse" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-xl border-2 border-background animate-bounce">
                <Flame className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-5xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 bg-clip-text text-transparent">
                {streak}
              </p>
              <p className="text-sm text-muted-foreground">days in a row 🔥</p>
              {streak >= 7 && (
                <Badge className="mt-2 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 animate-pulse">
                  🌟 On Fire!
                </Badge>
              )}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-orange-500/20">
            <p className="text-xs text-muted-foreground text-center">
              Keep it up! You're building an amazing habit! 💪
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Achievements Card */}
      <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/30 hover:scale-[1.02] hover:border-purple-500/50 transition-all duration-300 animate-fade-in relative overflow-hidden group" style={{ animationDelay: '200ms' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/5 to-purple-500/10 animate-pulse" />
        <CardHeader className="pb-3 relative">
          <CardTitle className="text-base flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-purple-500 animate-pulse" />
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold">
                Achievements
              </span>
            </span>
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
              {badges.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-3 gap-3">
            {badges.slice(0, 6).map((badge, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredBadge(idx)}
                onMouseLeave={() => setHoveredBadge(null)}
                className={`aspect-square rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex flex-col items-center justify-center text-3xl border-2 border-purple-500/40 cursor-pointer relative overflow-hidden transition-all duration-300 ${
                  hoveredBadge === idx ? 'scale-110 shadow-2xl border-purple-500' : 'hover:scale-105'
                }`}
                title={badge}
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 ${hoveredBadge === idx ? 'animate-pulse' : ''}`} />
                <span className="relative z-10">
                  {['🏆', '⭐', '🎯', '💎', '👑', '🔥'][idx % 6]}
                </span>
                {hoveredBadge === idx && (
                  <p className="absolute bottom-1 text-[8px] font-bold text-white bg-black/50 px-1 rounded">
                    {badge.split(' ').slice(0, 2).join(' ')}
                  </p>
                )}
              </div>
            ))}
          </div>
          {badges.length > 6 && (
            <div className="mt-4 text-center">
              <Button variant="ghost" size="sm" className="text-purple-500 hover:text-purple-600 hover:bg-purple-500/10">
                View All {badges.length} Badges →
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Daily Goals Card */}
      <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20 hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: '300ms' }}>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Target className="w-4 h-4 text-green-500" />
            Daily Goals
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">📚 Complete 3 lessons</span>
              <Badge variant="outline" className="text-xs">2/3</Badge>
            </div>
            <Progress value={66} className="h-1" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">⏱️ Study 30 minutes</span>
              <Badge variant="outline" className="text-xs">22/30</Badge>
            </div>
            <Progress value={73} className="h-1" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">✅ Take 1 quiz</span>
              <Badge className="text-xs bg-green-500">Done!</Badge>
            </div>
            <Progress value={100} className="h-1" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
