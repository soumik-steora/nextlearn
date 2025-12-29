import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Award, Share2, Download, ExternalLink, Copy, CheckCircle, Mail, Linkedin, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

type Certificate = {
  id: string;
  courseName: string;
  courseId: string;
  issuedAt: string;
  verificationCode: string;
  blockchainHash?: string;
  instructor: string;
  skills: string[];
};

type Recommendation = {
  id: string;
  fromName: string;
  fromRole: string;
  content: string;
  date: string;
  status: 'pending' | 'approved';
};

export default function StudentCredentials() {
  const navigate = useNavigate();
  const [certificates] = useState<Certificate[]>([
    {
      id: '1',
      courseName: 'Advanced Mathematics',
      courseId: '1',
      issuedAt: '2024-01-15',
      verificationCode: 'CERT-2024-001-AM',
      blockchainHash: '0x1234...5678',
      instructor: 'Dr. Sarah Johnson',
      skills: ['Algebra', 'Calculus', 'Problem Solving']
    },
    {
      id: '2',
      courseName: 'Physics Mastery',
      courseId: '2',
      issuedAt: '2024-02-20',
      verificationCode: 'CERT-2024-002-PM',
      blockchainHash: '0xabcd...ef90',
      instructor: 'Prof. Michael Chen',
      skills: ['Mechanics', 'Thermodynamics', 'Scientific Method']
    }
  ]);

  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: '1',
      fromName: 'Dr. Sarah Johnson',
      fromRole: 'Mathematics Instructor',
      content: 'Excellent student with strong analytical skills and dedication to learning.',
      date: '2024-01-20',
      status: 'approved'
    },
    {
      id: '2',
      fromName: 'Prof. Michael Chen',
      fromRole: 'Physics Professor',
      content: 'Outstanding performance in physics coursework. Shows great potential.',
      date: '2024-02-25',
      status: 'pending'
    }
  ]);

  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');

  const handleShareCertificate = (cert: Certificate) => {
    const shareUrl = `${window.location.origin}/verify/${cert.verificationCode}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Certificate link copied to clipboard');
  };

  const handleDownloadCertificate = (cert: Certificate) => {
    toast.success('Certificate downloaded');
  };

  const handleExportToLinkedIn = (cert: Certificate) => {
    const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(cert.courseName)}&organizationId=EDUVERSE&issueYear=${new Date(cert.issuedAt).getFullYear()}&issueMonth=${new Date(cert.issuedAt).getMonth() + 1}&certUrl=${encodeURIComponent(window.location.origin + '/verify/' + cert.verificationCode)}&certId=${cert.verificationCode}`;
    window.open(linkedInUrl, '_blank');
    toast.success('Redirecting to LinkedIn...');
  };

  const handleRequestRecommendation = () => {
    if (!requestMessage.trim()) {
      toast.error('Please enter a message for your request');
      return;
    }
    toast.success('Recommendation request sent');
    setRequestMessage('');
    setShowRequestDialog(false);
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
            <h1 className="text-3xl font-bold">My Credentials</h1>
            <p className="text-muted-foreground mt-1">Manage and share your verified achievements</p>
          </div>
        </div>

      {/* Certificates Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Verified Certificates
              </CardTitle>
              <CardDescription>Blockchain-verified course completion certificates</CardDescription>
            </div>
            <Badge variant="secondary">{certificates.length} Certificates</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {certificates.map((cert) => (
              <Card key={cert.id} className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{cert.courseName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Issued by {cert.instructor} • {new Date(cert.issuedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="outline" className="gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Verified
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Verification Code</p>
                      <div className="flex items-center gap-2">
                        <code className="text-sm bg-muted px-2 py-1 rounded">{cert.verificationCode}</code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            navigator.clipboard.writeText(cert.verificationCode);
                            toast.success('Code copied');
                          }}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {cert.blockchainHash && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Blockchain Hash</p>
                        <code className="text-xs bg-muted px-2 py-1 rounded block overflow-x-auto">
                          {cert.blockchainHash}
                        </code>
                      </div>
                    )}

                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Skills Demonstrated</p>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleShareCertificate(cert)}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Link
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadCertificate(cert)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportToLinkedIn(cert)}
                    >
                      <Linkedin className="h-4 w-4 mr-2" />
                      Add to LinkedIn
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <a href={`/verify/${cert.verificationCode}`} target="_blank">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Public
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Teacher Recommendations</CardTitle>
              <CardDescription>Professional endorsements from instructors</CardDescription>
            </div>
            <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Mail className="h-4 w-4 mr-2" />
                  Request Recommendation
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Request Recommendation</DialogTitle>
                  <DialogDescription>
                    Send a request to your instructor for a professional recommendation
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Select Instructor</Label>
                    <Input placeholder="Search instructors..." />
                  </div>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      placeholder="Tell your instructor why you're requesting this recommendation..."
                      value={requestMessage}
                      onChange={(e) => setRequestMessage(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleRequestRecommendation}>Send Request</Button>
                    <Button variant="outline" onClick={() => setShowRequestDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <Card key={rec.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{rec.fromName}</h4>
                      <p className="text-sm text-muted-foreground">{rec.fromRole}</p>
                    </div>
                    <Badge variant={rec.status === 'approved' ? 'default' : 'secondary'}>
                      {rec.status === 'approved' ? 'Approved' : 'Pending'}
                    </Badge>
                  </div>
                  <p className="text-foreground mb-2">{rec.content}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(rec.date).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
