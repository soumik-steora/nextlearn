import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen, Search, Users, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CourseAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CourseAssignmentDialog({ open, onOpenChange }: CourseAssignmentDialogProps) {
  const [searchStudent, setSearchStudent] = useState('');
  const [searchCourse, setSearchCourse] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const { toast } = useToast();

  const students = [
    { id: '1', name: 'Rahul Sharma', class: 'Grade 10', enrolledCourses: 3 },
    { id: '2', name: 'Priya Patel', class: 'Grade 10', enrolledCourses: 4 },
    { id: '3', name: 'Amit Kumar', class: 'Grade 11', enrolledCourses: 2 },
    { id: '4', name: 'Sneha Reddy', class: 'Grade 11', enrolledCourses: 5 },
    { id: '5', name: 'Vikram Singh', class: 'Grade 12', enrolledCourses: 3 },
  ];

  const availableCourses = [
    { id: '1', title: 'Advanced Mathematics', class: 'Grade 10-11', students: 45 },
    { id: '2', title: 'Physics Mastery', class: 'Grade 10', students: 38 },
    { id: '3', title: 'Chemistry Essentials', class: 'Grade 11', students: 52 },
    { id: '4', title: 'Biology Fundamentals', class: 'Grade 10-12', students: 41 },
    { id: '5', title: 'Computer Science', class: 'Grade 11-12', students: 36 },
  ];

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.class.toLowerCase().includes(searchStudent.toLowerCase())
  );

  const filteredCourses = availableCourses.filter(c =>
    c.title.toLowerCase().includes(searchCourse.toLowerCase()) ||
    c.class.toLowerCase().includes(searchCourse.toLowerCase())
  );

  const handleAssign = () => {
    if (selectedStudents.length === 0 || selectedCourses.length === 0) {
      toast({
        title: "Selection required",
        description: "Please select at least one student and one course",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Courses assigned successfully",
      description: `${selectedCourses.length} course(s) assigned to ${selectedStudents.length} student(s)`,
    });

    setSelectedStudents([]);
    setSelectedCourses([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Assign Courses to Students</DialogTitle>
          <DialogDescription>
            Select students and courses to grant access
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Students Selection */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Select Students
                {selectedStudents.length > 0 && (
                  <Badge variant="secondary">{selectedStudents.length} selected</Badge>
                )}
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <ScrollArea className="h-[400px] border rounded-lg p-4">
              <div className="space-y-2">
                {filteredStudents.map((student) => (
                  <Card 
                    key={student.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedStudents.includes(student.id) 
                        ? 'border-primary bg-primary/5' 
                        : ''
                    }`}
                    onClick={() => {
                      setSelectedStudents(prev =>
                        prev.includes(student.id)
                          ? prev.filter(id => id !== student.id)
                          : [...prev, student.id]
                      );
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <Checkbox 
                            checked={selectedStudents.includes(student.id)}
                            className="mt-1"
                          />
                          <div>
                            <p className="font-semibold">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.class}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {student.enrolledCourses} courses enrolled
                            </p>
                          </div>
                        </div>
                        {selectedStudents.includes(student.id) && (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Courses Selection */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Select Courses
                {selectedCourses.length > 0 && (
                  <Badge variant="secondary">{selectedCourses.length} selected</Badge>
                )}
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  value={searchCourse}
                  onChange={(e) => setSearchCourse(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <ScrollArea className="h-[400px] border rounded-lg p-4">
              <div className="space-y-2">
                {filteredCourses.map((course) => (
                  <Card 
                    key={course.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedCourses.includes(course.id) 
                        ? 'border-primary bg-primary/5' 
                        : ''
                    }`}
                    onClick={() => {
                      setSelectedCourses(prev =>
                        prev.includes(course.id)
                          ? prev.filter(id => id !== course.id)
                          : [...prev, course.id]
                      );
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <Checkbox 
                            checked={selectedCourses.includes(course.id)}
                            className="mt-1"
                          />
                          <div>
                            <p className="font-semibold">{course.title}</p>
                            <p className="text-sm text-muted-foreground">{course.class}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {course.students} students enrolled
                            </p>
                          </div>
                        </div>
                        {selectedCourses.includes(course.id) && (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            {selectedStudents.length > 0 && selectedCourses.length > 0 && (
              <span>
                Assigning {selectedCourses.length} course(s) to {selectedStudents.length} student(s)
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAssign}
              className="bg-gradient-to-r from-primary to-accent"
            >
              Assign Courses
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
