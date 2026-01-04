import { useState, useEffect } from "react";
import { Sun, TrendingUp, Battery, Coins } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EnergyDashboard = () => {
  const [currentPower, setCurrentPower] = useState(3.2);
  const [energyToday, setEnergyToday] = useState(24.5);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPower(prev => Math.max(0, prev + (Math.random() - 0.5) * 0.3));
      setEnergyToday(prev => prev + Math.random() * 0.05);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: "Current Output",
      value: `${currentPower.toFixed(1)} kW`,
      change: "+12%",
      icon: Sun,
      iconColor: "text-solar",
    },
    {
      title: "Energy Today",
      value: `${energyToday.toFixed(1)} kWh`,
      change: "+8%",
      icon: TrendingUp,
      iconColor: "text-primary",
    },
    {
      title: "Battery Level",
      value: "78%",
      change: "Charging",
      icon: Battery,
      iconColor: "text-success",
    },
    {
      title: "RECs Earned",
      value: "12",
      change: "+3 today",
      icon: Coins,
      iconColor: "text-accent",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Real-Time </span>
            <span className="text-gradient">Energy Monitoring</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Track your solar production and automatically mint RECs when energy is exported to the grid.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card 
              key={stat.title} 
              variant="blockchain"
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-primary mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Energy Flow Visualization */}
        <div className="mt-12">
          <Card variant="glass" className="p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Solar Panel */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl bg-solar/20 flex items-center justify-center animate-pulse-glow">
                  <Sun className="w-12 h-12 text-solar" />
                </div>
                <span className="mt-3 font-medium text-foreground">Solar Panels</span>
                <span className="text-sm text-muted-foreground">{currentPower.toFixed(1)} kW</span>
              </div>

              {/* Flow Arrow */}
              <div className="hidden lg:flex items-center">
                <div className="w-32 h-1 bg-gradient-to-r from-solar to-primary rounded-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/30 to-transparent animate-blockchain" style={{ backgroundSize: '200% 100%' }} />
                </div>
              </div>

              {/* Smart Meter */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl bg-primary/20 flex items-center justify-center glow-primary">
                  <TrendingUp className="w-12 h-12 text-primary" />
                </div>
                <span className="mt-3 font-medium text-foreground">Smart Meter</span>
                <span className="text-sm text-muted-foreground">Recording</span>
              </div>

              {/* Flow Arrow */}
              <div className="hidden lg:flex items-center">
                <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent rounded-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/30 to-transparent animate-blockchain" style={{ backgroundSize: '200% 100%', animationDelay: '0.5s' }} />
                </div>
              </div>

              {/* Blockchain */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl bg-accent/20 flex items-center justify-center glow-accent">
                  <Coins className="w-12 h-12 text-accent" />
                </div>
                <span className="mt-3 font-medium text-foreground">REC Token</span>
                <span className="text-sm text-muted-foreground">Auto-Minted</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EnergyDashboard;
