import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import { Shield, Building2, User, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { License } from '@/types/lms';

export default function LicenseManagement() {
  const [selectedType, setSelectedType] = useState<'individual' | 'school' | 'institution'>('individual');

  // Mock current license
  const currentLicense: License = {
    type: 'individual',
    status: 'active',
    expiresAt: '2025-12-31',
    features: ['Access to all courses', 'Practice exams', 'Certificates', 'Forum access']
  };

  const licenseTypes = [
    {
      type: 'individual' as const,
      name: 'Individual License',
      icon: User,
      price: '₹4,999/year',
      features: ['Access to all courses', 'Practice exams', 'Certificates', 'Forum access', 'Progress tracking'],
      maxUsers: 1
    },
    {
      type: 'school' as const,
      name: 'School License',
      icon: Building2,
      price: '₹49,999/year',
      features: ['All individual features', 'Up to 100 students', 'Teacher dashboard', 'Bulk enrollment', 'Analytics'],
      maxUsers: 100
    },
    {
      type: 'institution' as const,
      name: 'Institution License',
      icon: Shield,
      price: 'Custom pricing',
      features: ['All school features', 'Unlimited students', 'API access', 'White-label options', 'Dedicated support'],
      maxUsers: -1
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'expired':
        return <XCircle className="h-5 w-5 text-destructive" />;
      case 'trial':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'active':
        return 'default';
      case 'expired':
        return 'destructive';
      case 'trial':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              License Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage your access and subscription plans
            </p>
          </div>

          {/* Current License Status */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Current License</CardTitle>
                  <CardDescription>Your active subscription details</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(currentLicense.status)}
                  <Badge variant={getStatusVariant(currentLicense.status)}>
                    {currentLicense.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-muted-foreground">License Type</Label>
                  <p className="text-lg font-semibold capitalize">{currentLicense.type}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Expires On</Label>
                  <p className="text-lg font-semibold">{new Date(currentLicense.expiresAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="mt-6">
                <Label className="text-muted-foreground mb-3 block">Included Features</Label>
                <div className="grid md:grid-cols-2 gap-2">
                  {currentLicense.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* License Plans */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Available Plans</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {licenseTypes.map((license) => {
                const Icon = license.icon;
                const isCurrentPlan = license.type === currentLicense.type;

                return (
                  <Card
                    key={license.type}
                    className={`relative ${isCurrentPlan ? 'border-primary shadow-lg' : ''}`}
                  >
                    {isCurrentPlan && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge>Current Plan</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{license.name}</CardTitle>
                          <p className="text-2xl font-bold text-primary">{license.price}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {license.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className="w-full"
                        variant={isCurrentPlan ? 'outline' : 'default'}
                        disabled={isCurrentPlan}
                      >
                        {isCurrentPlan ? 'Current Plan' : 'Upgrade Now'}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Request Quote */}
          <Card>
            <CardHeader>
              <CardTitle>Request Custom Quote</CardTitle>
              <CardDescription>
                Need a custom plan? Contact us for institutional pricing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" placeholder="Enter organization name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-count">Expected Users</Label>
                  <Input id="user-count" type="number" placeholder="Number of users" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license-type">License Type</Label>
                  <Select value={selectedType} onValueChange={(v: any) => setSelectedType(v)}>
                    <SelectTrigger id="license-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="school">School</SelectItem>
                      <SelectItem value="institution">Institution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              <Button className="mt-4">Request Quote</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
