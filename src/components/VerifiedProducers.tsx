import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Building2, MapPin } from 'lucide-react';

interface VerifiedProducer {
  id: string;
  full_name: string | null;
  company_name: string | null;
  address: string | null;
}

const VerifiedProducers = () => {
  const [producers, setProducers] = useState<VerifiedProducer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVerifiedProducers = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, company_name, address')
        .eq('is_verified', true)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setProducers(data);
      }
      setLoading(false);
    };

    fetchVerifiedProducers();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        </div>
      </section>
    );
  }

  if (producers.length === 0) {
    return null;
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-card/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <Badge variant="accent" className="mb-4">Verified Network</Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Verified Energy Producers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These energy producers have been verified and certified through our blockchain-based verification system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {producers.map((producer) => (
            <Card key={producer.id} variant="glass" className="hover:border-primary/50 transition-all hover:scale-[1.02]">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-white">
                    {producer.full_name?.[0]?.toUpperCase() || 'P'}
                  </div>
                  <Badge variant="success" className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg mb-2">{producer.full_name || 'Energy Producer'}</CardTitle>
                {producer.company_name && (
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-1">
                    <Building2 className="w-3 h-3" />
                    {producer.company_name}
                  </p>
                )}
                {producer.address && (
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {producer.address}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VerifiedProducers;
