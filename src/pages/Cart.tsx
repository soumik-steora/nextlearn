import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { ShoppingCart, Trash2, Zap, Sparkles, Gift, TrendingUp, AlertCircle } from 'lucide-react';
import { getCurrentUser, updateUser } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

interface CartItem {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
}

export default function Cart() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const user = getCurrentUser();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [xpDiscount, setXpDiscount] = useState(0);
  const [appliedXP, setAppliedXP] = useState(0);

  // Mock cart items - in production, this would come from localStorage or backend
  useEffect(() => {
    const mockItems: CartItem[] = [
      {
        id: '1',
        title: 'Complete Web Development Bootcamp',
        description: 'Master HTML, CSS, JavaScript, React, and Node.js',
        price: 2999,
        originalPrice: 4999,
        image: '🌐',
        category: 'courses'
      },
      {
        id: '2',
        title: 'Data Science & Machine Learning',
        description: 'Python, Pandas, NumPy, TensorFlow, and PyTorch',
        price: 3499,
        originalPrice: 5999,
        image: '📊',
        category: 'courses'
      }
    ];
    setCartItems(mockItems);
  }, []);

  if (!user) {
    navigate('/auth');
    return null;
  }

  const userXP = 3450; // From gamification system
  const xpToRupeeRate = 0.1; // 1 XP = ₹0.10
  const maxXPDiscount = 50; // Maximum 50% discount using XP

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const maxXPAllowed = Math.min(userXP, (subtotal * maxXPDiscount) / 100 / xpToRupeeRate);
  const discount = appliedXP * xpToRupeeRate;
  const total = Math.max(0, subtotal - discount);

  const handleXPSliderChange = (value: number[]) => {
    setAppliedXP(value[0]);
    setXpDiscount(value[0] * xpToRupeeRate);
  };

  const applyXP = () => {
    if (appliedXP > userXP) {
      toast({
        title: "Insufficient XP",
        description: "You don't have enough XP for this discount",
        variant: "destructive"
      });
      return;
    }
    setXpDiscount(appliedXP * xpToRupeeRate);
    toast({
      title: "XP Applied!",
      description: `You're using ${appliedXP} XP for ₹${discount.toFixed(2)} discount`,
    });
  };

  const removeItem = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
    toast({
      title: "Removed from cart",
      description: "Item has been removed from your cart"
    });
  };

  const proceedToPayment = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add items to your cart before checkout",
        variant: "destructive"
      });
      return;
    }

    // Save XP usage to history
    if (appliedXP > 0) {
      const updatedUser = {
        ...user,
        xpHistory: [
          ...(user.xpHistory || []),
          {
            id: Date.now().toString(),
            amount: -appliedXP,
            reason: 'Purchase discount',
            date: new Date(),
            orderTotal: total
          }
        ]
      };
      updateUser(updatedUser);
    }

    navigate('/payment/cart', { state: { cartItems, xpDiscount: discount, appliedXP } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-2 md:gap-3 mb-2">
            <ShoppingCart className="h-8 w-8 md:h-10 md:w-10 text-primary" />
            Shopping Cart
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Review your items and apply XP rewards for discounts
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="py-12 md:py-16 text-center">
                  <ShoppingCart className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-4 text-muted-foreground/30" />
                  <h3 className="text-lg md:text-xl font-semibold mb-2">Your cart is empty</h3>
                  <p className="text-muted-foreground mb-4 text-sm md:text-base">Add some courses to get started!</p>
                  <Button onClick={() => navigate('/shop')}>
                    Browse Courses
                  </Button>
                </CardContent>
              </Card>
            ) : (
              cartItems.map((item, idx) => (
                <Card key={item.id} className="overflow-hidden animate-fade-in hover:shadow-lg transition-all" style={{ animationDelay: `${idx * 100}ms` }}>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Item Image */}
                      <div className="w-full sm:w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                        {item.image}
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                          <div className="flex-1">
                            <h3 className="font-bold text-base md:text-lg mb-1">{item.title}</h3>
                            <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 self-end sm:self-start"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-3">
                          {item.originalPrice && (
                            <span className="text-xs md:text-sm text-muted-foreground line-through">
                              ₹{item.originalPrice}
                            </span>
                          )}
                          <span className="text-lg md:text-2xl font-bold text-primary">
                            ₹{item.price}
                          </span>
                          {item.originalPrice && (
                            <Badge variant="secondary" className="text-xs">
                              {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Order Summary & XP Rewards */}
          <div className="space-y-4">
            {/* XP Rewards Card */}
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <CardHeader className="relative">
                <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                  <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                  XP Rewards Discount
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">Use your earned XP to save money!</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 relative">
                {/* XP Balance */}
                <div className="p-3 md:p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs md:text-sm text-muted-foreground">Your XP Balance</span>
                    <div className="flex items-center gap-1">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="font-bold text-lg md:text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {userXP}
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] md:text-xs text-muted-foreground">
                    1 XP = ₹{xpToRupeeRate} • Max {maxXPDiscount}% discount
                  </p>
                </div>

                {/* XP Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs md:text-sm font-medium">Apply XP</label>
                    <Badge variant="outline" className="text-xs">
                      {appliedXP} XP = ₹{discount.toFixed(2)}
                    </Badge>
                  </div>
                  <Slider
                    value={[appliedXP]}
                    onValueChange={handleXPSliderChange}
                    max={maxXPAllowed}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-[10px] md:text-xs text-muted-foreground">
                    <span>0 XP</span>
                    <span>{Math.round(maxXPAllowed)} XP</span>
                  </div>
                </div>

                {appliedXP > 0 && (
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg animate-fade-in">
                    <div className="flex items-start gap-2">
                      <Gift className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs md:text-sm font-medium text-green-700 dark:text-green-400">
                          You're saving ₹{discount.toFixed(2)}!
                        </p>
                        <p className="text-[10px] md:text-xs text-muted-foreground mt-1">
                          {userXP - appliedXP} XP will remain after purchase
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm md:text-base">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  {appliedXP > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-1">
                        <Zap className="h-3 w-3" />
                        XP Discount ({appliedXP} XP)
                      </span>
                      <span className="font-semibold">-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between text-base md:text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                {appliedXP > 0 && (
                  <div className="flex items-center gap-2 p-2 bg-primary/5 rounded text-xs md:text-sm">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span>You're saving {((discount / subtotal) * 100).toFixed(1)}% with XP!</span>
                  </div>
                )}

                <Button
                  className="w-full text-sm md:text-base"
                  size="lg"
                  onClick={proceedToPayment}
                  disabled={cartItems.length === 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Proceed to Payment
                </Button>

                <Button
                  variant="outline"
                  className="w-full text-sm md:text-base"
                  onClick={() => navigate('/shop')}
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
