import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  School, MapPin, Phone, Mail, Globe, Calendar, 
  Users, BookOpen, Award, Save, Upload, Building2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SchoolProfile() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Green Valley International School',
    tagline: 'Excellence in Education Since 1995',
    description: 'We are committed to providing world-class education with a focus on holistic development, innovative teaching methods, and student-centered learning.',
    address: '123 Education Street, Knowledge City, State - 110001',
    phone: '+91 98765 43210',
    email: 'admin@greenvalley.edu',
    website: 'www.greenvalley.edu',
    established: '1995',
    affiliation: 'CBSE (Central Board of Secondary Education)',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200'
  });

  const stats = [
    { icon: Users, label: 'Total Students', value: '1,247', color: 'text-blue-600' },
    { icon: Users, label: 'Teaching Staff', value: '87', color: 'text-green-600' },
    { icon: BookOpen, label: 'Active Courses', value: '124', color: 'text-purple-600' },
    { icon: Award, label: 'Achievements', value: '45+', color: 'text-orange-600' },
  ];

  const handleSave = () => {
    toast({
      title: "Profile updated",
      description: "School profile has been updated successfully",
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <School className="h-10 w-10 text-primary" />
                School Profile
              </h1>
              <p className="text-muted-foreground text-lg mt-2">
                Manage your institution's information and branding
              </p>
            </div>
            <Button 
              size="lg" 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-gradient-to-r from-primary to-accent"
            >
              {isEditing ? (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  Save Changes
                </>
              ) : (
                'Edit Profile'
              )}
            </Button>
          </div>
        </div>

        {/* Profile Header Card */}
        <Card className="mb-8 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary via-accent to-purple-500" />
          <CardContent className="relative pt-0 px-6 pb-6">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16">
              <div className="relative group">
                <div className="w-32 h-32 rounded-xl border-4 border-background bg-background overflow-hidden shadow-xl">
                  <img 
                    src={profile.logo} 
                    alt="School Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {isEditing && (
                  <Button 
                    size="sm" 
                    className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                )}
              </div>
              
              <div className="flex-1 md:mt-20">
                {isEditing ? (
                  <div className="space-y-3">
                    <Input
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="text-2xl font-bold"
                    />
                    <Input
                      value={profile.tagline}
                      onChange={(e) => setProfile({...profile, tagline: e.target.value})}
                      className="text-muted-foreground"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold">{profile.name}</h2>
                    <p className="text-muted-foreground text-lg">{profile.tagline}</p>
                  </>
                )}
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                    <Calendar className="h-3 w-3 mr-1" />
                    Est. {profile.established}
                  </Badge>
                  <Badge variant="secondary">
                    <Building2 className="h-3 w-3 mr-1" />
                    {profile.affiliation}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color.replace('text-', 'from-')} to-${stat.color.split('-')[1]}-400/20`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Details Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Institution Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Address
                </Label>
                {isEditing ? (
                  <Textarea
                    value={profile.address}
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                    rows={3}
                  />
                ) : (
                  <p className="text-muted-foreground">{profile.address}</p>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary" />
                    Phone
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profile.phone}
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.phone}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    Email
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    Website
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profile.website}
                      onChange={(e) => setProfile({...profile, website: e.target.value})}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.website}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>About</Label>
              {isEditing ? (
                <Textarea
                  value={profile.description}
                  onChange={(e) => setProfile({...profile, description: e.target.value})}
                  rows={4}
                />
              ) : (
                <p className="text-muted-foreground">{profile.description}</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
