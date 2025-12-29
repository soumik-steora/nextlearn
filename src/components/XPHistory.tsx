import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Zap, TrendingUp, TrendingDown, Calendar, ShoppingBag } from 'lucide-react';
import { XPTransaction } from '@/types/lms';

interface XPHistoryProps {
  transactions: XPTransaction[];
}

export default function XPHistory({ transactions }: XPHistoryProps) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalEarned = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSpent = Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
          <Zap className="h-5 w-5 text-primary" />
          XP Transaction History
        </CardTitle>
        <div className="grid grid-cols-2 gap-3 md:gap-4 mt-4">
          <div className="p-3 md:p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs md:text-sm text-muted-foreground">Earned</span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-green-600">+{totalEarned}</p>
          </div>
          <div className="p-3 md:p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <span className="text-xs md:text-sm text-muted-foreground">Spent</span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-red-600">-{totalSpent}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] md:h-[400px] pr-4">
          {sortedTransactions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Zap className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No transaction history yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-start gap-3 p-3 md:p-4 bg-gradient-to-r from-background via-primary/5 to-background rounded-lg border border-primary/10 hover:border-primary/30 transition-all"
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    transaction.amount > 0 
                      ? 'bg-green-500/10 border-2 border-green-500/30' 
                      : 'bg-red-500/10 border-2 border-red-500/30'
                  }`}>
                    {transaction.amount > 0 ? (
                      <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-green-500" />
                    ) : (
                      <ShoppingBag className="h-5 w-5 md:h-6 md:w-6 text-red-500" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-sm md:text-base">{transaction.reason}</p>
                      <Badge 
                        variant={transaction.amount > 0 ? 'default' : 'destructive'}
                        className="self-start sm:self-auto"
                      >
                        {transaction.amount > 0 ? '+' : ''}{transaction.amount} XP
                      </Badge>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(transaction.date).toLocaleDateString()}
                      </span>
                      {transaction.orderTotal && (
                        <span className="text-[10px] sm:text-xs">
                          Order: ₹{transaction.orderTotal.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
