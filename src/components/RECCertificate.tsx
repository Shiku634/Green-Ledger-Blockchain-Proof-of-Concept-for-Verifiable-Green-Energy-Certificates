import { Leaf, Sparkles, Shield, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RECCertificateProps {
  tokenId: string;
  energyAmount: number;
  timestamp: string;
  prosumer: string;
  status: "minted" | "transferred" | "retired";
}

const RECCertificate = ({ 
  tokenId, 
  energyAmount, 
  timestamp, 
  prosumer, 
  status 
}: RECCertificateProps) => {
  const statusColors = {
    minted: "bg-primary/20 text-primary",
    transferred: "bg-accent/20 text-accent",
    retired: "bg-muted text-muted-foreground",
  };

  return (
    <Card variant="glow" className="relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--primary)/0.3)_25%,transparent_25%,transparent_50%,hsl(var(--primary)/0.3)_50%,hsl(var(--primary)/0.3)_75%,transparent_75%,transparent)] bg-[length:20px_20px]" />
      </div>
      
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Renewable Energy Certificate</h3>
              <p className="text-sm text-muted-foreground font-mono">#{tokenId}</p>
            </div>
          </div>
          <Badge className={statusColors[status]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>

        {/* Energy Amount */}
        <div className="bg-muted/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Energy Certified</span>
            <Sparkles className="w-4 h-4 text-solar" />
          </div>
          <div className="text-3xl font-bold text-gradient mt-1">
            {energyAmount} kWh
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Source</span>
            <span className="text-foreground flex items-center gap-1">
              <Shield className="w-3 h-3 text-primary" />
              Solar PV
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Prosumer</span>
            <span className="text-foreground font-mono text-xs">{prosumer}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Issued</span>
            <span className="text-foreground">{timestamp}</span>
          </div>
        </div>

        {/* Verification */}
        <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-success" />
          <span className="text-xs text-muted-foreground">
            Verified on Ethereum Blockchain
          </span>
        </div>
      </div>
    </Card>
  );
};

export default RECCertificate;
