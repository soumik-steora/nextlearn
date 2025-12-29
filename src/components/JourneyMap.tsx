import { CheckCircle, Lock, Trophy, Star, Sparkles, Target, BookOpen, PlayCircle, FileText, ChevronDown } from 'lucide-react';
import { Course, Subject, Chapter, Content } from '@/types/lms';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface JourneyMapProps {
  course: Course;
  onContentClick?: (content: Content, subject: Subject, chapter: Chapter) => void;
  onTestClick?: (test: { id: string; title: string; type: 'chapter' | 'subject' | 'final' }, subject: Subject, chapter?: Chapter) => void;
  onPracticeClick?: (content: Content, subject: Subject, chapter: Chapter) => void;
  selectedContentId?: string;
  completedContents?: Set<string>;
  completedPracticeExams?: Set<string>;
}

export default function JourneyMap({ 
  course, 
  onContentClick, 
  onTestClick, 
  onPracticeClick,
  selectedContentId,
  completedContents = new Set(),
  completedPracticeExams = new Set()
}: JourneyMapProps) {
  // Mock progress - in real app, this would come from user data
  const completedSubjects = 0;
  const currentSubjectIndex = 0;
  const currentChapterIndex = 2;
  const completedContentsInChapter = completedContents.size;

  const getSubjectStatus = (subjectIndex: number) => {
    if (subjectIndex < completedSubjects) return 'completed';
    if (subjectIndex === currentSubjectIndex) return 'in-progress';
    return 'locked';
  };

  const getChapterStatus = (subjectIndex: number, chapterIndex: number) => {
    if (subjectIndex < currentSubjectIndex) return 'completed';
    if (subjectIndex > currentSubjectIndex) return 'locked';
    if (chapterIndex < currentChapterIndex) return 'completed';
    if (chapterIndex === currentChapterIndex) return 'in-progress';
    return 'locked';
  };

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className="p-6 space-y-8">
        <div className="text-center mb-6 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10 blur-3xl -z-10" />
          
          <Sparkles className="w-8 h-8 mx-auto mb-3 text-yellow-500 animate-pulse" />
          <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Your Learning Journey
          </h3>
          <p className="text-sm text-muted-foreground">
            Subject {currentSubjectIndex + 1} • Chapter {currentChapterIndex + 1}
          </p>
          
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20">
            <div className="flex items-center justify-center gap-3">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-bounce" />
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  {completedSubjects * 100 + currentChapterIndex * 10 + completedContentsInChapter}
                </span>
                <span className="text-sm text-muted-foreground ml-2">XP</span>
              </div>
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div className="mt-2 flex gap-2 justify-center">
              <Badge variant="secondary" className="text-xs">
                <Target className="w-3 h-3 mr-1" />
                Level {Math.floor((completedSubjects * 100 + currentChapterIndex * 10 + completedContentsInChapter) / 50)}
              </Badge>
            </div>
          </div>
        </div>

        {course.subjects.map((subject, subIdx) => {
          const status = getSubjectStatus(subIdx);
          
          return (
            <div key={subject.id} className="relative">
              {/* Vertical connecting line with gradient */}
              {subIdx < course.subjects.length - 1 && (
                <div className="absolute left-6 top-16 w-1 h-full bg-gradient-to-b from-primary/50 via-purple-500/30 to-transparent rounded-full" />
              )}

              {/* Subject Node with glow effect */}
              {/* Subject Node with glow effect - now collapsible */}
              <details className="mb-4 group">
                <summary className="flex items-center gap-3 cursor-pointer list-none">
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180 flex-shrink-0 text-muted-foreground" />
                  <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300 flex-shrink-0 ${
                    status === 'completed' 
                      ? 'bg-gradient-to-br from-green-400 to-green-600 border-green-500 shadow-lg shadow-green-500/50' 
                      : status === 'in-progress'
                      ? 'bg-gradient-to-br from-primary to-purple-500 border-primary/70 animate-pulse shadow-lg shadow-primary/50'
                      : 'bg-muted border-muted-foreground/20 grayscale'
                  }`}>
                    {status === 'completed' ? (
                      <Trophy className="w-6 h-6 text-white animate-bounce" />
                    ) : status === 'locked' ? (
                      <Lock className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <span className="text-white font-bold">{subIdx + 1}</span>
                    )}
                    {status === 'completed' && (
                      <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors break-words">
                      {subject.title}
                    </h4>
                    <Badge 
                      variant={status === 'in-progress' ? 'default' : 'outline'} 
                      className={`text-xs ${
                        status === 'completed' ? 'bg-green-500/10 text-green-600 border-green-500/20' : ''
                      }`}
                    >
                      {status === 'completed' ? '✓ Completed' : status === 'in-progress' ? '⚡ In Progress' : '🔒 Locked'}
                    </Badge>
                  </div>
                </summary>
                
                {/* Chapters in this subject - Interactive */}
                {status !== 'locked' && (
                  <div className="mt-4 ml-4 space-y-3">
                    {subject.chapters.map((chapter, chIdx) => {
                      const chapterStatus = getChapterStatus(subIdx, chIdx);
                      
                      return (
                        <details key={chapter.id} className="group/chapter">
                          <summary className="flex items-center gap-2 cursor-pointer list-none group/summary">
                            <ChevronDown className="w-3 h-3 transition-transform group-open/chapter:rotate-180 flex-shrink-0 text-muted-foreground" />
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover/summary:scale-110 flex-shrink-0 ${
                              chapterStatus === 'completed'
                                ? 'bg-gradient-to-br from-green-400/20 to-green-600/20 border-green-500 shadow-md shadow-green-500/20'
                                : chapterStatus === 'in-progress'
                                ? 'bg-gradient-to-br from-primary/20 to-purple-500/20 border-primary shadow-md shadow-primary/20 animate-pulse'
                                : 'bg-muted border-muted-foreground/20 grayscale'
                            }`}>
                              {chapterStatus === 'completed' ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : chapterStatus === 'locked' ? (
                                <Lock className="w-3 h-3 text-muted-foreground" />
                              ) : (
                                <span className="text-xs font-medium text-primary">{chIdx + 1}</span>
                              )}
                            </div>
                            <div className="flex-1 p-2 rounded-lg hover:bg-accent/50 transition-all duration-300 group-hover/summary:translate-x-1 min-w-0">
                              <p className="text-sm font-medium group-hover/chapter:text-primary transition-colors break-words">
                                {chapter.title.split(':')[1]?.trim() || chapter.title}
                              </p>
                              {chapterStatus === 'in-progress' && (
                                <div className="mt-1 space-y-1">
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                                      <div 
                                        className="h-full bg-gradient-to-r from-primary to-purple-500 transition-all duration-300"
                                        style={{ width: `${(completedContentsInChapter / chapter.contents.length) * 100}%` }}
                                      />
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                      {completedContentsInChapter}/{chapter.contents.length}
                                    </span>
                                  </div>
                                </div>
                              )}
                              {chapterStatus === 'completed' && (
                                <p className="text-xs text-green-600 mt-1">
                                  🎉 All done! +50 XP
                                </p>
                              )}
                            </div>
                          </summary>
                          
                          {/* Chapter Content Items */}
                          {chapterStatus !== 'locked' && (
                            <div className="ml-10 mt-2 space-y-1">
                              {chapter.contents.map((content, cIdx) => {
                                const isCompleted = completedContents.has(content.id);
                                const isSelected = selectedContentId === content.id;
                                
                                return (
                                  <button
                                    key={content.id}
                                    onClick={() => onContentClick?.(content, subject, chapter)}
                                    className={`w-full text-left p-2 rounded-md text-xs flex items-center gap-2 transition-all duration-300 hover:bg-accent/70 hover:scale-[1.02] hover:translate-x-1 hover:shadow-md ${
                                      isSelected ? 'bg-gradient-to-r from-primary/20 to-accent/20 scale-[1.02] shadow-md border-l-2 border-primary' : ''
                                    } ${isCompleted ? 'opacity-70' : ''}`}
                                  >
                                    <span className={`flex-shrink-0 transition-transform duration-300 ${isSelected ? 'scale-125' : ''}`}>
                                      {content.type === 'video' && <PlayCircle className="w-3 h-3" />}
                                      {content.type === 'text' && <FileText className="w-3 h-3" />}
                                      {!['video', 'text'].includes(content.type) && <BookOpen className="w-3 h-3" />}
                                    </span>
                                    <span className="flex-1 truncate">{cIdx + 1}. {content.title}</span>
                                    {content.practiceExam && (
                                      <span className="text-[10px] px-1.5 py-0.5 rounded border border-primary/20 text-muted-foreground">
                                        Practice{completedPracticeExams.has(content.practiceExam.id) ? ' ✓' : ''}
                                      </span>
                                    )}
                                    {isCompleted && (
                                      <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0 animate-bounce" />
                                    )}
                                  </button>
                                );
                              })}
                              
                              {/* Chapter Test */}
                              {chapter.test && (
                                <button
                                  onClick={() => onTestClick?.({ id: chapter.test!.id, title: chapter.test!.title, type: 'chapter' }, subject, chapter)}
                                  className="w-full text-left p-2 rounded-md text-xs flex items-center gap-2 font-medium text-primary hover:bg-gradient-to-r hover:from-primary/20 hover:to-accent/20 transition-all duration-300 hover:scale-[1.02] hover:translate-x-1 hover:shadow-md border border-primary/20 mt-2"
                                >
                                  <Trophy className="w-3 h-3 animate-pulse" />
                                  🎯 Chapter Test
                                </button>
                              )}
                            </div>
                          )}
                        </details>
                      );
                    })}
                    
                    {/* Subject Final Test */}
                    {subject.finalTest && (
                      <button
                        onClick={() => onTestClick?.({ id: subject.finalTest!.id, title: subject.finalTest!.title, type: 'subject' }, subject)}
                        className="w-full text-left p-3 rounded-lg text-sm flex items-center gap-2 font-semibold bg-gradient-to-r from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border border-primary/30 mt-3"
                      >
                        <Trophy className="w-4 h-4 text-primary animate-bounce" />
                        🏆 Subject Final Test
                      </button>
                    )}
                  </div>
                )}
              </details>
            </div>
          );
        })}

        {/* Final Exam Node */}
        <div className="flex items-start gap-4 group">
          <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30">
            <Trophy className="w-6 h-6 text-muted-foreground grayscale" />
          </div>
          <div className="flex-1 p-3 rounded-lg border border-dashed border-muted-foreground/30 hover:border-primary/50 transition-colors">
            <h4 className="font-semibold mb-1 flex items-center gap-2">
              <span>Final Course Exam</span>
              <Sparkles className="w-4 h-4 text-yellow-500" />
            </h4>
            <Badge variant="outline" className="text-xs mb-2">🔒 Locked</Badge>
            <p className="text-xs text-muted-foreground">
              Complete all subjects to unlock the final challenge and earn your certificate! 🏆
            </p>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
