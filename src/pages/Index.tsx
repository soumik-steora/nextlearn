import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GraduationCap, BookOpen, Award, Users, User, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { authService } from '@/lib/auth';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const Index = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const handleLogout = () => { authService.logout(); navigate('/auth'); };

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      navigate('/courses');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <nav className="container mx-auto px-4 py-6 flex justify-between items-center relative z-10 animate-fade-in">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/')}>
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary via-purple-500 to-accent shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30 transition-all duration-300 group-hover:scale-110">
            <GraduationCap className="h-8 w-8 text-primary-foreground group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            🎓 NextLearn
          </span>
        </div>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-11 w-11 md:h-10 md:w-10" aria-label="Open profile menu">
                <User className="h-5 w-5 md:h-4 md:w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{user?.name}</span>
                  <span className="text-xs text-muted-foreground">{user?.email}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/profile')}>
                <User className="h-4 w-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button 
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/30"
            size="lg"
          >
            ✨ Get Started
          </Button>
        )}
      </nav>

      <main className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 animate-fade-in">
          <div className="inline-block mb-4 animate-scale-in">
            <span className="text-6xl animate-bounce inline-block">🚀</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent animate-fade-in leading-tight">
            Master Your Learning Journey
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
            🎯 Comprehensive courses, interactive content, and personalized assessments to help you excel! ✨
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in" style={{ animationDelay: '400ms' }}>
            <Button 
              size="lg" 
              onClick={() => navigate('/auth')} 
              className="text-xl px-12 py-7 bg-gradient-to-r from-primary via-purple-500 to-accent hover:from-primary/90 hover:via-purple-500/90 hover:to-accent/90 hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:shadow-primary/40"
            >
              🎓 Start Learning Today
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/courses')} 
              className="text-xl px-12 py-7 border-2 hover:scale-110 transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10"
            >
              📚 Explore Courses
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-primary/5 shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-3 group animate-fade-in border-2 border-primary/10 hover:border-primary/30" style={{ animationDelay: '600ms' }}>
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary to-purple-500 w-fit mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <BookOpen className="h-10 w-10 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              📖 Rich Content
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Access videos, texts, PDFs, and interactive materials designed for deep learning.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-accent/5 shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 hover:-translate-y-3 group animate-fade-in border-2 border-accent/10 hover:border-accent/30" style={{ animationDelay: '800ms' }}>
            <div className="p-4 rounded-xl bg-gradient-to-br from-accent to-pink-500 w-fit mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <Award className="h-10 w-10 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-accent to-pink-500 bg-clip-text text-transparent">
              🏆 Assessments
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Practice exams, chapter tests, and comprehensive evaluations to track your progress.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-purple-500/5 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-3 group animate-fade-in border-2 border-purple-500/10 hover:border-purple-500/30" style={{ animationDelay: '1000ms' }}>
            <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-accent w-fit mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <Users className="h-10 w-10 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-500 to-accent bg-clip-text text-transparent">
              👥 Community
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Engage in discussions, ask questions, and learn together with peers.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: '1200ms' }}>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 hover:scale-110 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-sm text-muted-foreground">📚 Courses</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 hover:scale-110 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-accent to-pink-500 bg-clip-text text-transparent mb-2">
              10K+
            </div>
            <div className="text-sm text-muted-foreground">🎓 Students</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 hover:scale-110 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-accent bg-clip-text text-transparent mb-2">
              50+
            </div>
            <div className="text-sm text-muted-foreground">👨‍🏫 Instructors</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 hover:scale-110 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              95%
            </div>
            <div className="text-sm text-muted-foreground">⭐ Satisfaction</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
