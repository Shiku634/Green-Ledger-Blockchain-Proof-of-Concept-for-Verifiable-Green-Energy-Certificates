import { Sun, Zap, Shield, ArrowRight, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Hero = () => {
  const { user, role } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-radial opacity-60" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-slide-up">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Blockchain-Powered Energy Certification</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up delay-100">
          <span className="text-foreground">Verifiable </span>
          <span className="text-gradient">Green Energy</span>
          <br />
          <span className="text-foreground">Certificates</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up delay-200">
          Track renewable energy origin with immutable transparency. 
          Smart contracts automatically issue NFT-based RECs for every unit of solar power exported.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up delay-300">
          {user ? (
            <Link to={role === 'admin' ? '/admin' : '/producer'}>
              <Button variant="glow" size="xl">
                <ArrowRight className="w-5 h-5" />
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link to="/auth">
                <Button variant="glow" size="xl">
                  <Sun className="w-5 h-5" />
                  Start as Producer
                </Button>
              </Link>
              <Link to="/auth">
                <Button variant="glass" size="xl">
                  <LogIn className="w-5 h-5" />
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up delay-400">
          <div className="glass rounded-xl p-6 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sun className="w-5 h-5 text-solar" />
              <span className="text-3xl font-bold text-foreground">2,450</span>
            </div>
            <p className="text-sm text-muted-foreground">kWh Generated Today</p>
          </div>
          <div className="glass rounded-xl p-6 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">847</span>
            </div>
            <p className="text-sm text-muted-foreground">RECs Issued</p>
          </div>
          <div className="glass rounded-xl p-6 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-accent" />
              <span className="text-3xl font-bold text-foreground">100%</span>
            </div>
            <p className="text-sm text-muted-foreground">Verified on Chain</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
