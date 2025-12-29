import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Crown, Star, Sparkles, Target, Timer, TrendingUp, Zap } from 'lucide-react';
import { Leaderboard } from '@/types/lms';

interface ProfileLeaderboardProps {
  leaderboards: Leaderboard[];
}

export default function ProfileLeaderboard({ leaderboards }: ProfileLeaderboardProps) {
  const [hoveredStudent, setHoveredStudent] = useState<string | null>(null);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { icon: Crown, color: 'from-yellow-400 to-amber-500', text: '👑 Champion', glow: 'shadow-yellow-500/50' };
    if (rank === 2) return { icon: Medal, color: 'from-gray-300 to-gray-400', text: '🥈 Runner-up', glow: 'shadow-gray-400/50' };
    if (rank === 3) return { icon: Award, color: 'from-amber-600 to-amber-700', text: '🥉 Third Place', glow: 'shadow-amber-600/50' };
    return { icon: Target, color: 'from-primary to-accent', text: `#${rank}`, glow: 'shadow-primary/30' };
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {leaderboards.length === 0 ? (
        <Card className="border-2 border-dashed">
          <CardContent className="py-12 sm:py-16">
            <div className="text-center text-muted-foreground">
              <Trophy className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 opacity-30 animate-pulse" />
              <p className="text-base sm:text-lg font-medium">No leaderboard data available yet.</p>
              <p className="text-sm mt-2">Complete courses to see your rankings!</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        leaderboards.map((leaderboard) => {
          const topThree = leaderboard.students.filter(s => s.rank <= 3).sort((a, b) => a.rank - b.rank);
          const others = leaderboard.students.filter(s => s.rank > 3);

          return (
            <Card key={leaderboard.courseId} className="overflow-hidden border-2 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-b-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary animate-pulse" />
                  <div>
                    <CardTitle className="text-lg sm:text-2xl">{leaderboard.courseName}</CardTitle>
                    <CardDescription className="text-sm sm:text-base">🏆 Course Champions Leaderboard</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-8">
                {/* Podium for Top 3 */}
                {topThree.length > 0 && (
                  <div className="mb-8 sm:mb-12">
                    <div className="flex items-end justify-center gap-2 sm:gap-6 mb-6 sm:mb-8">
                      {/* 2nd Place */}
                      {topThree.find(s => s.rank === 2) && (
                        <div className="flex flex-col items-center animate-scale-in" style={{ animationDelay: '0.1s' }}>
                          <div className="relative mb-2 sm:mb-4">
                            <div className="absolute -inset-2 bg-gray-400/30 rounded-full blur-xl animate-pulse" />
                            <div className="relative w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center border-2 sm:border-4 border-gray-400 shadow-2xl">
                              <span className="text-xl sm:text-3xl font-bold text-white">2</span>
                            </div>
                            <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2">
                              <Medal className="h-5 w-5 sm:h-7 sm:w-7 text-gray-400 animate-pulse" />
                            </div>
                          </div>
                          <div className="w-20 sm:w-32 h-28 sm:h-40 bg-gradient-to-br from-gray-400/20 to-gray-500/20 border-gray-400/50 border-2 rounded-t-xl flex flex-col items-center justify-start pt-3 sm:pt-6 shadow-lg transform transition-all hover:scale-105 hover:-translate-y-1">
                            <p className="font-bold text-xs sm:text-lg mb-1 text-center px-1">{topThree.find(s => s.rank === 2)?.name.split(' ')[0]}</p>
                            <Badge variant="secondary" className="text-xs px-1 sm:px-2 py-1 bg-gradient-to-r from-gray-300 to-gray-400">
                              {topThree.find(s => s.rank === 2)?.totalScore}
                            </Badge>
                          </div>
                        </div>
                      )}

                      {/* 1st Place */}
                      {topThree.find(s => s.rank === 1) && (
                        <div className="flex flex-col items-center animate-scale-in mb-4 sm:mb-6">
                          <div className="relative mb-2 sm:mb-4">
                            <div className="absolute -inset-2 sm:-inset-3 bg-yellow-400/30 rounded-full blur-2xl animate-pulse" />
                            <div className="relative w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 flex items-center justify-center border-4 sm:border-6 border-yellow-400 shadow-2xl shadow-yellow-500/50 animate-pulse">
                              <span className="text-2xl sm:text-4xl font-bold text-white drop-shadow-2xl">1</span>
                            </div>
                            <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 animate-bounce">
                              <Crown className="h-7 w-7 sm:h-10 sm:w-10 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                            </div>
                          </div>
                          <div className="w-24 sm:w-40 h-36 sm:h-52 bg-gradient-to-br from-yellow-400/30 via-yellow-500/20 to-yellow-600/30 border-yellow-400/70 border-4 rounded-t-2xl flex flex-col items-center justify-start pt-4 sm:pt-8 shadow-2xl transform transition-all hover:scale-110 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 to-transparent animate-pulse" />
                            <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl" />
                            <div className="relative z-10">
                              <p className="font-bold text-sm sm:text-xl mb-2 text-center px-1">{topThree.find(s => s.rank === 1)?.name.split(' ')[0]}</p>
                              <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 shadow-lg">
                                <Trophy className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                {topThree.find(s => s.rank === 1)?.totalScore}
                              </Badge>
                              <div className="mt-2 flex gap-1 justify-center">
                                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400 animate-pulse" />
                                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400 animate-pulse delay-75" />
                                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400 animate-pulse delay-150" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 3rd Place */}
                      {topThree.find(s => s.rank === 3) && (
                        <div className="flex flex-col items-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
                          <div className="relative mb-2 sm:mb-4">
                            <div className="absolute -inset-2 bg-amber-600/20 rounded-full blur-xl animate-pulse" />
                            <div className="relative w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center border-2 sm:border-4 border-amber-600 shadow-2xl">
                              <span className="text-xl sm:text-3xl font-bold text-white">3</span>
                            </div>
                            <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2">
                              <Award className="h-5 w-5 sm:h-7 sm:w-7 text-amber-600 animate-pulse" />
                            </div>
                          </div>
                          <div className="w-20 sm:w-32 h-24 sm:h-36 bg-gradient-to-br from-amber-600/20 to-amber-700/20 border-amber-600/50 border-2 rounded-t-xl flex flex-col items-center justify-start pt-3 sm:pt-6 shadow-lg transform transition-transform hover:scale-105">
                            <p className="font-bold text-xs sm:text-lg mb-1 text-center px-1">{topThree.find(s => s.rank === 3)?.name.split(' ')[0]}</p>
                            <Badge variant="secondary" className="text-xs px-1 sm:px-2 py-1">
                              {topThree.find(s => s.rank === 3)?.totalScore}
                            </Badge>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Other Top Performers - Enhanced */}
                {others.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Other Top Performers
                    </h3>
                    <div className="space-y-3">
                      {others.map((student) => {
                        const isHovered = hoveredStudent === student.userId;
                        const rankBadge = getRankBadge(student.rank);
                        
                        return (
                          <div
                            key={student.userId}
                            onMouseEnter={() => setHoveredStudent(student.userId)}
                            onMouseLeave={() => setHoveredStudent(null)}
                            className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                              isHovered ? 'border-primary/50 shadow-2xl scale-[1.02] bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10' : 'border-primary/10 bg-gradient-to-r from-background via-primary/5 to-background'
                            }`}
                          >
                            {isHovered && <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 animate-pulse" />}
                            <div className="flex items-center gap-4 flex-1 relative z-10">
                              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${rankBadge.color} flex items-center justify-center font-bold text-xl shadow-lg border-2 border-background transition-all duration-300 ${isHovered ? 'scale-110 rotate-12' : ''}`}>
                                #{student.rank}
                              </div>
                              <div className="flex-1">
                                <p className={`font-bold text-lg transition-all duration-300 ${isHovered ? 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent' : ''}`}>{student.name}</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                  <span className="flex items-center gap-1"><Target className={`w-4 h-4 ${isHovered ? 'text-primary' : ''}`} />{student.completedChapters} chapters</span>
                                  <span className="flex items-center gap-1"><Timer className={`w-4 h-4 ${isHovered ? 'text-accent' : ''}`} />{Math.floor(student.averageTime / 60)} mins</span>
                                  {isHovered && <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0 animate-fade-in"><TrendingUp className="w-3 h-3 mr-1" />Top {student.rank}</Badge>}
                                </div>
                              </div>
                            </div>
                            <div className="text-right relative z-10">
                              <div className={`flex items-center gap-2 justify-end transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
                                <Zap className={`w-5 h-5 ${isHovered ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
                                <p className={`text-3xl font-bold ${isHovered ? 'bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent' : ''}`}>{student.totalScore}</p>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">points</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
