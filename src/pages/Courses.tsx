import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { authService } from '@/lib/auth';
import { mockCourses } from '@/data/mockData';
import { Clock, User, BookOpen, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';

const Courses = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(authService.getCurrentUser());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('all');

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = filterClass === 'all' || course.class === filterClass;
    return matchesSearch && matchesClass;
  });

  const isEnrolled = (courseId: string) => user?.enrolledCourses.includes(courseId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
            🎓 Explore Amazing Courses
          </h1>
          <p className="text-muted-foreground text-lg">Find the perfect course to advance your learning journey! ✨</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8 animate-scale-in">
          <div className="flex-1 relative group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 group-focus-within:text-primary transition-colors" />
            <Input
              placeholder="🔍 Search for your perfect course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-2 focus:border-primary transition-all duration-300 bg-gradient-to-r from-background to-primary/5"
            />
          </div>
          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger className="w-full md:w-56 h-12 border-2 hover:border-primary transition-all duration-300 bg-gradient-to-r from-background to-accent/5">
              <SelectValue placeholder="🎯 Filter by grade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">📚 All Grades</SelectItem>
              <SelectItem value="Grade 8">8️⃣ Grade 8</SelectItem>
              <SelectItem value="Grade 9">9️⃣ Grade 9</SelectItem>
              <SelectItem value="Grade 10">🔟 Grade 10</SelectItem>
              <SelectItem value="Grade 11">1️⃣1️⃣ Grade 11</SelectItem>
              <SelectItem value="Grade 12">1️⃣2️⃣ Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <Card 
              key={course.id} 
              className="overflow-hidden group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 animate-fade-in border-2 hover:border-primary/30"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {isEnrolled(course.id) && (
                  <Badge className="absolute top-3 right-3 bg-primary animate-scale-in">
                    Enrolled
                  </Badge>
                )}
              </div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="group-hover:scale-110 transition-transform duration-300">
                    {course.class}
                  </Badge>
                  <span className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                    ₹{course.price}
                  </span>
                </div>
                <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors duration-300">
                  {course.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1 group/item hover:text-primary transition-colors duration-300">
                    <User className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-1 group/item hover:text-primary transition-colors duration-300">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 group/item hover:text-primary transition-colors duration-300">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.subjects.length} subjects</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full group-hover:scale-105 transition-transform duration-300"
                  onClick={() => navigate(`/course/${course.id}`)}
                  variant={isEnrolled(course.id) ? "secondary" : "default"}
                >
                  {isEnrolled(course.id) ? 'Continue Learning' : 'View Details'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
