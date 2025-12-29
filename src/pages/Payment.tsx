import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { mockCourses } from '@/data/mockData';
import { getCurrentUser, updateUser } from '@/lib/auth';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Banknote } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Payment() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const user = getCurrentUser();
  const course = mockCourses.find(c => c.id === courseId);
  const [paymentType, setPaymentType] = useState<'onetime' | 'emi'>('onetime');
  const [emiMonths, setEmiMonths] = useState(3);

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        </div>
        <Navbar />
        <div className="container mx-auto px-4 py-8 relative z-10">
          <p className="text-center text-muted-foreground">Course not found</p>
        </div>
      </div>
    );
  }

  const handlePayment = () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    // Mock payment processing
    const updatedUser = {
      ...user,
      enrolledCourses: [...user.enrolledCourses, course.id]
    };
    updateUser(updatedUser);

    toast({
      title: "Payment Successful!",
      description: "You are now enrolled in the course",
    });

    navigate(`/course/${course.id}`);
  };

  const emiAmount = Math.ceil(course.price / emiMonths);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
      
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
          💳 Complete Your Purchase
        </h1>

        <div className="grid lg:grid-cols-2 gap-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div>
            <Card className="mb-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-2 hover:border-primary/30">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
                <CardTitle className="text-xl">📚 Course Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-hidden rounded-lg mb-4 group">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{course.description}</p>
                <p className="text-sm text-muted-foreground">👨‍🏫 Instructor: {course.instructor}</p>
                <p className="text-sm text-muted-foreground">⏱️ Duration: {course.duration}</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 border-2 hover:border-accent/30">
              <CardHeader className="bg-gradient-to-r from-accent/5 to-purple-500/5">
                <CardTitle className="text-xl">💰 Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentType} onValueChange={(v) => setPaymentType(v as 'onetime' | 'emi')}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="onetime" id="onetime" />
                    <Label htmlFor="onetime" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>One-time Payment</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Pay ₹{course.price} now
                      </p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="emi" id="emi" />
                    <Label htmlFor="emi" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4" />
                        <span>EMI (3 months)</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Pay ₹{emiAmount}/month for 3 months
                      </p>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-2 hover:border-primary/30">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-purple-500/5">
                <CardTitle className="text-xl">💳 Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input id="cardName" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" type="password" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6 border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                <CardTitle className="text-xl">📋 Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-lg">
                  <span>Course Price</span>
                  <span className="font-semibold">₹{course.price}</span>
                </div>
                {paymentType === 'emi' && (
                  <>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>EMI (3 months)</span>
                      <span>₹{emiAmount}/month</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Due Today</span>
                      <span>₹{emiAmount}</span>
                    </div>
                  </>
                )}
                <div className="border-t pt-4 flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    ₹{paymentType === 'onetime' ? course.price : emiAmount}
                  </span>
                </div>
                <Button 
                  onClick={handlePayment} 
                  className="w-full bg-gradient-to-r from-primary via-purple-500 to-accent hover:from-primary/90 hover:via-purple-500/90 hover:to-accent/90 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-primary/30" 
                  size="lg"
                >
                  🎉 Complete Payment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
