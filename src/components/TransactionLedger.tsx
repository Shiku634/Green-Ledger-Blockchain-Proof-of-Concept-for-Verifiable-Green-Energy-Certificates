import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft, Coins, Clock } from "lucide-react";

interface Transaction {
  id: string;
  type: "mint" | "transfer" | "retire";
  tokenId: string;
  from: string;
  to: string;
  timestamp: string;
  blockNumber: number;
}

const initialTransactions: Transaction[] = [
  {
    id: "tx1",
    type: "mint",
    tokenId: "REC-001847",
    from: "0x0000...0000",
    to: "0x7a23...f9d1",
    timestamp: "2 min ago",
    blockNumber: 19234567,
  },
  {
    id: "tx2",
    type: "transfer",
    tokenId: "REC-001846",
    from: "0x7a23...f9d1",
    to: "0x9c45...b2e8",
    timestamp: "15 min ago",
    blockNumber: 19234560,
  },
  {
    id: "tx3",
    type: "retire",
    tokenId: "REC-001845",
    from: "0x3b89...a2c4",
    to: "0x0000...0000",
    timestamp: "1 hour ago",
    blockNumber: 19234512,
  },
  {
    id: "tx4",
    type: "mint",
    tokenId: "REC-001844",
    from: "0x0000...0000",
    to: "0x3b89...a2c4",
    timestamp: "2 hours ago",
    blockNumber: 19234489,
  },
];

const TransactionLedger = () => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [newTxFlash, setNewTxFlash] = useState(false);

  // Simulate new transactions
  useEffect(() => {
    const interval = setInterval(() => {
      const newTx: Transaction = {
        id: `tx${Date.now()}`,
        type: "mint",
        tokenId: `REC-00${Math.floor(1848 + Math.random() * 100)}`,
        from: "0x0000...0000",
        to: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
        timestamp: "Just now",
        blockNumber: transactions[0].blockNumber + 1,
      };
      
      setTransactions(prev => [newTx, ...prev.slice(0, 4)]);
      setNewTxFlash(true);
      setTimeout(() => setNewTxFlash(false), 1000);
    }, 8000);

    return () => clearInterval(interval);
  }, [transactions]);

  const typeConfig = {
    mint: {
      icon: Coins,
      color: "text-primary",
      bgColor: "bg-primary/10",
      label: "Minted",
    },
    transfer: {
      icon: ArrowUpRight,
      color: "text-accent",
      bgColor: "bg-accent/10",
      label: "Transferred",
    },
    retire: {
      icon: ArrowDownLeft,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      label: "Retired",
    },
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Blockchain </span>
            <span className="text-gradient">Transaction Ledger</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every certificate action is permanently recorded on the blockchain, 
            creating an immutable audit trail.
          </p>
        </div>

        <Card variant="glass">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${newTxFlash ? 'bg-primary animate-ping' : 'bg-primary'}`} />
                <span className="text-sm text-muted-foreground">Live</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {transactions.map((tx, index) => {
                const config = typeConfig[tx.type];
                const Icon = config.icon;
                
                return (
                  <div 
                    key={tx.id}
                    className={`p-4 hover:bg-muted/30 transition-colors ${
                      index === 0 && newTxFlash ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">{tx.tokenId}</span>
                          <Badge variant="outline" className="text-xs">
                            {config.label}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground font-mono">
                          {tx.from} → {tx.to}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {tx.timestamp}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          Block #{tx.blockNumber}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TransactionLedger;
