import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, TrendingUp, Users, Award } from 'lucide-react';

export default function Forum() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <div className="mb-8 animate-fade-in text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
            💬 Discussion Forum
          </h1>
          <p className="text-muted-foreground text-lg">Connect with learners, share knowledge, and grow together</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-lg hover:shadow-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-3 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">1,234</h3>
              <p className="text-sm text-muted-foreground">Discussions</p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-lg hover:shadow-accent/20" style={{ animationDelay: '100ms' }}>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-purple-500 mx-auto mb-3 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">567</h3>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-all duration-300 animate-fade-in hover:shadow-lg hover:shadow-purple-500/20" style={{ animationDelay: '200ms' }}>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mx-auto mb-3 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">89</h3>
              <p className="text-sm text-muted-foreground">Top Contributors</p>
            </CardContent>
          </Card>
        </div>

        {/* Course Forums */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4 animate-fade-in">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold">Course Forums</h2>
          </div>

          {mockCourses.map((course, idx) => (
            <Card 
              key={course.id}
              className="cursor-pointer hover:scale-[1.02] transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
              onClick={() => navigate(`/course/${course.id}/discussions`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {course.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                  </div>
                  <Badge className="ml-4 bg-gradient-to-r from-primary to-accent border-0">
                    {course.subjects.length} Topics
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>{Math.floor(Math.random() * 100) + 10} Discussions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{Math.floor(Math.random() * 50) + 20} Members</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
