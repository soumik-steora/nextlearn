import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { mockCourses } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, Plus, User, ThumbsUp, Heart, Star, Reply, Award, Paperclip } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';

interface Reply {
  id: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: Date;
  likes: number;
}

interface Thread {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userReputation: number;
  title: string;
  content: string;
  replies: Reply[];
  createdAt: Date;
  likes: number;
  hearts: number;
  views: number;
}

export default function Discussions() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const course = mockCourses.find(c => c.id === courseId);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [newThread, setNewThread] = useState({ title: '', content: '' });
  const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [newThreadDialogOpen, setNewThreadDialogOpen] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Course not found</p>
        </div>
      </div>
    );
  }

  const handleCreateThread = () => {
    if (!user || !newThread.title || !newThread.content) return;

    const thread: Thread = {
      id: Date.now().toString(),
      courseId: courseId!,
      userId: user.id,
      userName: user.name,
      userReputation: Math.floor(Math.random() * 500) + 100,
      title: newThread.title,
      content: newThread.content,
      replies: [],
      createdAt: new Date(),
      likes: 0,
      hearts: 0,
      views: 0
    };

    setThreads([thread, ...threads]);
    setNewThread({ title: '', content: '' });
    setNewThreadDialogOpen(false); // Close dialog after posting
  };

  const handleReply = (threadId: string) => {
    if (!user || !replyContent) return;

    const reply: Reply = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      content: replyContent,
      createdAt: new Date(),
      likes: 0
    };

    setThreads(threads.map(t => 
      t.id === threadId 
        ? { ...t, replies: [...t.replies, reply] }
        : t
    ));
    setReplyContent('');
  };

  const handleReaction = (threadId: string, type: 'like' | 'heart') => {
    setThreads(threads.map(t => 
      t.id === threadId 
        ? { ...t, [type === 'like' ? 'likes' : 'hearts']: t[type === 'like' ? 'likes' : 'hearts'] + 1 }
        : t
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-5xl relative z-10">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
              💬 Discussion Forum
            </h1>
            <p className="text-muted-foreground">{course.title}</p>
          </div>
          <Dialog open={newThreadDialogOpen} onOpenChange={setNewThreadDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setNewThreadDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                New Thread
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Start a Discussion</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Thread title"
                  value={newThread.title}
                  onChange={(e) => setNewThread({ ...newThread, title: e.target.value })}
                />
                <Textarea
                  placeholder="What would you like to discuss?"
                  value={newThread.content}
                  onChange={(e) => setNewThread({ ...newThread, content: e.target.value })}
                  rows={5}
                />
                <div>
                  <label htmlFor="thread-files" className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Paperclip className="w-4 h-4" />
                    Attach files
                    <Input
                      id="thread-files"
                      type="file"
                      multiple
                      onChange={(e) => e.target.files && setAttachments(Array.from(e.target.files))}
                      className="hidden"
                    />
                  </label>
                  {attachments.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {attachments.map((file, idx) => (
                        <div key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                          <Paperclip className="w-3 h-3" />
                          {file.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <Button onClick={handleCreateThread} className="w-full">
                  Post Thread
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {threads.length === 0 ? (
          <Card className="animate-fade-in hover:scale-105 transition-all duration-300">
            <CardContent className="py-12 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 animate-bounce" />
              <p className="text-muted-foreground">No discussions yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start a conversation with your classmates 🚀
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {threads.map((thread, idx) => (
              <Card 
                key={thread.id} 
                className="cursor-pointer hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
                onClick={() => setSelectedThread(thread)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-lg flex-1 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {thread.title}
                    </CardTitle>
                    <Badge className="bg-gradient-to-r from-primary to-accent border-0">
                      {thread.replies.length} replies
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{thread.content}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <User className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <span className="font-medium">{thread.userName}</span>
                      <Badge variant="outline" className="ml-1 text-xs">
                        <Award className="w-3 h-3 mr-1" />
                        {thread.userReputation}
                      </Badge>
                    </div>
                    <Separator orientation="vertical" className="h-4" />
                    <span className="text-muted-foreground">{new Date(thread.createdAt).toLocaleDateString()}</span>
                    <Separator orientation="vertical" className="h-4" />
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReaction(thread.id, 'like');
                        }}
                        className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{thread.likes}</span>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReaction(thread.id, 'heart');
                        }}
                        className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors"
                      >
                        <Heart className="w-4 h-4" />
                        <span>{thread.hearts}</span>
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Thread Detail Dialog */}
        <Dialog open={!!selectedThread} onOpenChange={(open) => !open && setSelectedThread(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            {selectedThread && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {selectedThread.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  {/* Original Post */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <User className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{selectedThread.userName}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            <Award className="w-3 h-3 mr-1" />
                            {selectedThread.userReputation} reputation
                          </Badge>
                          <span>•</span>
                          <span>{new Date(selectedThread.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground pl-12">{selectedThread.content}</p>
                    <div className="flex items-center gap-4 pl-12">
                      <button 
                        onClick={() => handleReaction(selectedThread.id, 'like')}
                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{selectedThread.likes}</span>
                      </button>
                      <button 
                        onClick={() => handleReaction(selectedThread.id, 'heart')}
                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-red-500 transition-colors"
                      >
                        <Heart className="w-4 h-4" />
                        <span>{selectedThread.hearts}</span>
                      </button>
                    </div>
                  </div>

                  <Separator />

                  {/* Replies */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Reply className="w-4 h-4" />
                      {selectedThread.replies.length} Replies
                    </h3>
                    {selectedThread.replies.map((reply) => (
                      <div key={reply.id} className="space-y-2 pl-4 border-l-2 border-primary/20 hover:border-primary/50 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
                            <User className="w-4 h-4 text-primary-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{reply.userName}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(reply.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground pl-10">{reply.content}</p>
                        <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors pl-10">
                          <ThumbsUp className="w-3 h-3" />
                          <span>{reply.likes}</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Reply Input */}
                  <div className="space-y-3 pt-4 border-t">
                    <Textarea
                      placeholder="Write your reply..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      rows={3}
                    />
                    <div>
                      <label htmlFor="reply-files" className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Paperclip className="w-4 h-4" />
                        Attach files
                        <Input
                          id="reply-files"
                          type="file"
                          multiple
                          onChange={(e) => e.target.files && setAttachments(Array.from(e.target.files))}
                          className="hidden"
                        />
                      </label>
                      {attachments.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {attachments.map((file, idx) => (
                            <div key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                              <Paperclip className="w-3 h-3" />
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <Button 
                      onClick={() => handleReply(selectedThread.id)}
                      className="w-full bg-gradient-to-r from-primary to-accent"
                    >
                      <Reply className="w-4 h-4 mr-2" />
                      Post Reply
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
