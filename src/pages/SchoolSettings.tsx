import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings, Bell, Shield, CreditCard, Users, 
  Mail, Save, Key, Lock, Globe
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function SchoolSettings() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    studentEnrollment: true,
    courseCompletion: true,
    performanceAlerts: false,
    weeklyReports: true,
  });

  const [privacy, setPrivacy] = useState({
    showInDirectory: true,
    allowParentAccess: true,
    shareAnalytics: false,
  });

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated successfully",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
            <Settings className="h-10 w-10 text-primary" />
            School Settings
          </h1>
          <p className="text-muted-foreground text-lg mt-2">
            Manage your institution's preferences and configurations
          </p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="access">Access</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  General Settings
                </CardTitle>
                <CardDescription>Manage basic institution settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue="Asia/Kolkata (GMT +5:30)" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="academic-year">Academic Year</Label>
                  <Input id="academic-year" defaultValue="2024-2025" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Default Language</Label>
                  <Input id="language" defaultValue="English" />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">Public Profile</p>
                    <p className="text-sm text-muted-foreground">Make your school visible in the directory</p>
                  </div>
                  <Switch checked={privacy.showInDirectory} onCheckedChange={(checked) => 
                    setPrivacy({...privacy, showInDirectory: checked})
                  } />
                </div>

                <Button onClick={handleSave} className="w-full bg-gradient-to-r from-primary to-accent">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Choose what updates you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                  { key: 'studentEnrollment', label: 'Student Enrollment', desc: 'Notify when new students enroll' },
                  { key: 'courseCompletion', label: 'Course Completion', desc: 'Alert on course completions' },
                  { key: 'performanceAlerts', label: 'Performance Alerts', desc: 'Get notified about low performance' },
                  { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Receive weekly summary reports' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/5 transition-colors">
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch 
                      checked={notifications[item.key as keyof typeof notifications]} 
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, [item.key]: checked})
                      } 
                    />
                  </div>
                ))}

                <Button onClick={handleSave} className="w-full bg-gradient-to-r from-primary to-accent">
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage security and access controls</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Badge variant="outline">Recommended</Badge>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="current-password" className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Current Password
                    </Label>
                    <Input id="current-password" type="password" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="new-password" className="flex items-center gap-2">
                      <Key className="h-4 w-4" />
                      New Password
                    </Label>
                    <Input id="new-password" type="password" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold">Parent Access</p>
                      <p className="text-sm text-muted-foreground">Allow parents to view student progress</p>
                    </div>
                    <Switch checked={privacy.allowParentAccess} onCheckedChange={(checked) => 
                      setPrivacy({...privacy, allowParentAccess: checked})
                    } />
                  </div>
                </div>

                <Button onClick={handleSave} className="w-full bg-gradient-to-r from-primary to-accent">
                  <Save className="h-4 w-4 mr-2" />
                  Update Security
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing */}
          <TabsContent value="billing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Billing & Subscription
                </CardTitle>
                <CardDescription>Manage your license and payment details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border-2 border-primary/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">Premium School License</h3>
                      <p className="text-muted-foreground">110 seats • Active until Dec 31, 2025</p>
                    </div>
                    <Badge className="bg-green-500 text-white text-lg px-4 py-2">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold">₹2,49,999 <span className="text-lg font-normal text-muted-foreground">/year</span></p>
                    </div>
                    <Button variant="outline">Upgrade Plan</Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Payment Method</h4>
                  <div className="p-4 border rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white font-bold">
                        VISA
                      </div>
                      <div>
                        <p className="font-semibold">•••• 4242</p>
                        <p className="text-sm text-muted-foreground">Expires 12/25</p>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => toast({ title: "Edit Payment Method", description: "Payment method editor coming soon" })}
                    >
                      Edit
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Billing History</h4>
                  <div className="space-y-2">
                    {[
                      { date: '2024-01-01', amount: '₹2,49,999', status: 'Paid' },
                      { date: '2023-01-01', amount: '₹2,49,999', status: 'Paid' },
                    ].map((invoice, i) => (
                      <div key={i} className="p-4 border rounded-lg flex items-center justify-between hover:bg-accent/5">
                        <div>
                          <p className="font-semibold">{invoice.date}</p>
                          <p className="text-sm text-muted-foreground">{invoice.amount}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            {invoice.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Access Control */}
          <TabsContent value="access" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Access Control
                </CardTitle>
                <CardDescription>Manage admin users and permissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-lg">Admin Users</h4>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                      Add Admin
                    </Button>
                  </div>

                  {[
                    { name: 'Dr. Rajesh Gupta', role: 'Principal', email: 'principal@greenvalley.edu', permissions: 'Full Access' },
                    { name: 'Ms. Priya Sharma', role: 'Vice Principal', email: 'vp@greenvalley.edu', permissions: 'Limited' },
                    { name: 'Mr. Amit Kumar', role: 'Admin Coordinator', email: 'admin@greenvalley.edu', permissions: 'Limited' },
                  ].map((admin, i) => (
                    <div key={i} className="p-4 border rounded-lg hover:bg-accent/5 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{admin.name}</p>
                          <p className="text-sm text-muted-foreground">{admin.email}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="secondary">{admin.role}</Badge>
                            <Badge variant="outline">{admin.permissions}</Badge>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toast({ title: "Edit Admin", description: `Editing permissions for ${admin.name}` })}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">Share Analytics</p>
                    <p className="text-sm text-muted-foreground">Share anonymized data for platform improvement</p>
                  </div>
                  <Switch checked={privacy.shareAnalytics} onCheckedChange={(checked) => 
                    setPrivacy({...privacy, shareAnalytics: checked})
                  } />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
