import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { authService } from '@/lib/auth';
import { GraduationCap, LogOut, User, BookOpen, MessageSquare, Shield, ShoppingCart, ShoppingBag, School, Users, Award, Briefcase, TrendingUp } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Navbar = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/auth');
  };

  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/courses" className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">NextLearn</span>
        </Link>

        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/courses" aria-label="Go to courses">
              <BookOpen className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Courses</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/shop" aria-label="Go to shop">
              <ShoppingCart className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Shop</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild className="relative">
            <Link to="/cart" aria-label="Go to cart">
              <ShoppingBag className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Cart</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/forum" aria-label="Go to forum">
              <MessageSquare className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Forum</span>
            </Link>
          </Button>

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
              <DropdownMenuItem onClick={() => navigate('/portfolio')}>
                <Briefcase className="h-4 w-4 mr-2" />
                Portfolio
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/credentials')}>
                <Award className="h-4 w-4 mr-2" />
                Credentials
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/career-pathways')}>
                <TrendingUp className="h-4 w-4 mr-2" />
                Career Pathways
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/license')}>
                <Shield className="h-4 w-4 mr-2" />
                License
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/teacher-dashboard')}>
                <Users className="h-4 w-4 mr-2" />
                Teacher Dashboard
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/school-dashboard')}>
                <School className="h-4 w-4 mr-2" />
                School Dashboard
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/admin/dashboard')}>
                <Shield className="h-4 w-4 mr-2" />
                Admin Dashboard
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
