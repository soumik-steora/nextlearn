import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Star, BookOpen, Trophy, Zap, Crown, Sparkles, CheckCircle2, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Shop() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [cart, setCart] = useState<string[]>([]);

  const courses = [
    {
      id: '1',
      title: 'Complete Web Development Bootcamp',
      description: 'Master HTML, CSS, JavaScript, React, and Node.js',
      price: 2999,
      originalPrice: 4999,
      rating: 4.8,
      students: 12543,
      image: '🌐',
      category: 'courses',
      badge: 'Bestseller'
    },
    {
      id: '2',
      title: 'Data Science & Machine Learning',
      description: 'Python, Pandas, NumPy, TensorFlow, and PyTorch',
      price: 3499,
      originalPrice: 5999,
      rating: 4.9,
      students: 9876,
      image: '📊',
      category: 'courses',
      badge: 'Hot'
    },
    {
      id: '3',
      title: 'UI/UX Design Masterclass',
      description: 'Figma, Adobe XD, User Research, and Prototyping',
      price: 2499,
      originalPrice: 3999,
      rating: 4.7,
      students: 8234,
      image: '🎨',
      category: 'courses'
    },
  ];

  const bundles = [
    {
      id: 'bundle-1',
      title: 'Full Stack Developer Bundle',
      description: '5 courses including Frontend, Backend, Database, and DevOps',
      price: 8999,
      originalPrice: 15000,
      rating: 4.9,
      courses: 5,
      image: '💼',
      category: 'bundles',
      badge: 'Save 40%'
    },
    {
      id: 'bundle-2',
      title: 'School Premium License',
      description: 'Unlimited access for up to 100 students and 10 teachers',
      price: 49999,
      originalPrice: 75000,
      rating: 5.0,
      seats: 110,
      image: '🏫',
      category: 'licenses',
      badge: 'Enterprise'
    },
  ];

  const addToCart = (itemId: string, itemTitle: string) => {
    if (cart.includes(itemId)) {
      toast({
        title: "Already in cart",
        description: `${itemTitle} is already in your cart`,
      });
      return;
    }
    setCart([...cart, itemId]);
    toast({
      title: "Added to cart",
      description: `${itemTitle} has been added to your cart`,
    });
  };

  const buyNow = (itemId: string) => {
    navigate(`/payment/${itemId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <ShoppingCart className="h-10 w-10 text-primary" />
                Course Shop
              </h1>
              <p className="text-muted-foreground text-lg mt-2">
                Explore our premium courses, bundles, and school licenses
              </p>
            </div>
            <Button 
              size="lg" 
              className="relative group"
              onClick={() => navigate('/cart')}
            >
              <ShoppingCart className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
              Cart
              {cart.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white px-2">
                  {cart.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Special Offers Banner */}
        <Card className="mb-8 bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border-2 border-yellow-500/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Crown className="h-6 w-6 text-yellow-600" />
                  Limited Time Offer!
                </h3>
                <p className="text-muted-foreground">Get up to 40% off on all courses and bundles. Offer ends soon!</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Categories */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="all">All Products</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="bundles">Bundles</TabsTrigger>
            <TabsTrigger value="licenses">School Licenses</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Courses Section */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Featured Courses
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="group hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary/50">
                    <CardHeader>
                      <div className="text-6xl mb-4 text-center">{course.image}</div>
                      {/* {course.badge && (
                        <Badge className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white">
                          {course.badge}
                        </Badge>
                      )} */}
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {course.title}
                      </CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold">{course.rating}</span>
                        <span className="text-muted-foreground">({course.students.toLocaleString()} students)</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-primary">₹{course.price}</span>
                        <span className="text-lg text-muted-foreground line-through">₹{course.originalPrice}</span>
                        <Badge variant="secondary" className="ml-auto">
                          {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                        </Badge>
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => addToCart(course.id, course.title)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button 
                        className="flex-1"
                        onClick={() => buyNow(course.id)}
                      >
                        Buy Now
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            {/* Bundles Section */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-600" />
                Premium Bundles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bundles.map((bundle) => (
                  <Card key={bundle.id} className="group hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
                    <CardHeader>
                      <div className="text-6xl mb-4 text-center">{bundle.image}</div>
                      {/* {bundle.badge && (
                        <Badge className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm px-3 py-1">
                          {bundle.badge}
                        </Badge>
                      )} */}
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                        {bundle.title}
                      </CardTitle>
                      <CardDescription className="text-base">{bundle.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                          <span className="font-bold">{bundle.rating}</span>
                        </div>
                        {bundle.courses && (
                          <Badge variant="secondary" className="gap-1">
                            <BookOpen className="h-3 w-3" />
                            {bundle.courses} Courses
                          </Badge>
                        )}
                        {bundle.seats && (
                          <Badge variant="secondary" className="gap-1">
                            <Users className="h-3 w-3" />
                            {bundle.seats} Seats
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          ₹{bundle.price.toLocaleString()}
                        </span>
                        <span className="text-xl text-muted-foreground line-through">₹{bundle.originalPrice.toLocaleString()}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => addToCart(bundle.id, bundle.title)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button 
                        className="flex-1 bg-gradient-to-r from-primary to-accent"
                        onClick={() => buyNow(bundle.id)}
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        Buy Now
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="group hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <CardHeader>
                    <div className="text-6xl mb-4 text-center">{course.image}</div>
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">₹{course.price}</span>
                      <span className="text-lg text-muted-foreground line-through">₹{course.originalPrice}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => addToCart(course.id, course.title)}>
                      Add to Cart
                    </Button>
                    <Button className="flex-1" onClick={() => buyNow(course.id)}>Buy Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bundles">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bundles.filter(b => b.category === 'bundles').map((bundle) => (
                <Card key={bundle.id} className="group hover:shadow-2xl transition-all">
                  <CardHeader>
                    <div className="text-6xl mb-4 text-center">{bundle.image}</div>
                    <CardTitle>{bundle.title}</CardTitle>
                    <CardDescription>{bundle.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-primary">₹{bundle.price.toLocaleString()}</span>
                      <span className="text-xl text-muted-foreground line-through">₹{bundle.originalPrice.toLocaleString()}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => addToCart(bundle.id, bundle.title)}>
                      Add to Cart
                    </Button>
                    <Button className="flex-1" onClick={() => buyNow(bundle.id)}>Buy Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="licenses">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bundles.filter(b => b.category === 'licenses').map((license) => (
                <Card key={license.id} className="group hover:shadow-2xl transition-all border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardHeader>
                    <div className="text-6xl mb-4 text-center">{license.image}</div>
                    <CardTitle className="text-2xl">{license.title}</CardTitle>
                    <CardDescription className="text-base">{license.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        ₹{license.price.toLocaleString()}
                      </span>
                      <span className="text-xl text-muted-foreground line-through">₹{license.originalPrice.toLocaleString()}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => addToCart(license.id, license.title)}>
                      Add to Cart
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-primary to-accent" onClick={() => buyNow(license.id)}>
                      Buy Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
