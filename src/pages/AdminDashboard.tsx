import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  LogOut, Users, FileCheck, CheckCircle2, XCircle, Clock,
  Zap, Leaf, Sun, Wind, Droplets, Flame, ThermometerSun, MapPin, Image as ImageIcon, Award
} from 'lucide-react';
import { CertificateTemplate } from '@/components/CertificateTemplate';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Producer {
  id: string;
  user_id: string;
  full_name: string | null;
  company_name: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  is_verified: boolean;
  created_at: string;
}

interface EnergyDetail {
  id: string;
  user_id: string;
  energy_type: 'solar' | 'wind' | 'hydro' | 'biomass' | 'geothermal';
  capacity_kw: number;
  location: string;
  latitude: number | null;
  longitude: number | null;
  photo_url: string | null;
  installation_date: string | null;
  description: string | null;
  documentation_url: string | null;
  status: string;
  created_at: string;
}

interface Certificate {
  id: string;
  certificate_number: string;
  energy_type: 'solar' | 'wind' | 'hydro' | 'biomass' | 'geothermal';
  capacity_kw: number;
  issued_at: string;
  blockchain_hash: string | null;
  energy_detail_id: string;
}

const energyIcons = {
  solar: Sun,
  wind: Wind,
  hydro: Droplets,
  biomass: Flame,
  geothermal: ThermometerSun,
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, role, signOut, isLoading } = useAuth();
  const [producers, setProducers] = useState<Producer[]>([]);
  const [selectedProducer, setSelectedProducer] = useState<Producer | null>(null);
  const [producerDetails, setProducerDetails] = useState<EnergyDetail[]>([]);
  const [producerCertificates, setProducerCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewCertificate, setViewCertificate] = useState<Certificate | null>(null);
  const [certDialogOpen, setCertDialogOpen] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        navigate('/auth');
      } else if (role !== 'admin') {
        navigate('/producer');
      }
    }
  }, [user, role, isLoading, navigate]);

  useEffect(() => {
    if (role === 'admin') {
      fetchProducers();
    }
  }, [role]);

  const fetchProducers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to fetch producers');
    } else {
      setProducers(data || []);
    }
    setLoading(false);
  };

  const fetchProducerDetails = async (userId: string) => {
    const { data, error } = await supabase
      .from('energy_production_details')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to fetch energy details');
    } else {
      setProducerDetails(data || []);
    }

    // Also fetch certificates for this user
    const { data: certData } = await supabase
      .from('certificates')
      .select('*')
      .eq('producer_id', userId);

    if (certData) {
      setProducerCertificates(certData);
    }
  };

  const handleViewProducer = async (producer: Producer) => {
    setSelectedProducer(producer);
    await fetchProducerDetails(producer.user_id);
    setDialogOpen(true);
  };

  const handleApproveDetail = async (detailId: string) => {
    if (!user || !selectedProducer) return;

    const { error: updateError } = await supabase
      .from('energy_production_details')
      .update({
        status: 'approved',
        approved_at: new Date().toISOString(),
        approved_by: user.id
      })
      .eq('id', detailId);

    if (updateError) {
      toast.error('Failed to approve');
      return;
    }

    // Generate certificate
    const detail = producerDetails.find(d => d.id === detailId);
    if (detail) {
      const certNumber = `REC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      const blockchainHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;

      const { error: certError } = await supabase
        .from('certificates')
        .insert({
          producer_id: selectedProducer.user_id,
          energy_detail_id: detailId,
          certificate_number: certNumber,
          energy_type: detail.energy_type,
          capacity_kw: detail.capacity_kw,
          issued_at: new Date().toISOString(), // Ensure issued_at is set
          issued_by: user.id,
          blockchain_hash: blockchainHash,
        });

      if (certError) {
        toast.error('Failed to generate certificate');
        return;
      }

      // Verify producer
      await supabase
        .from('profiles')
        .update({ is_verified: true })
        .eq('user_id', selectedProducer.user_id);
    }

    toast.success('Approved and certificate generated!');
    fetchProducerDetails(selectedProducer.user_id);
    fetchProducers();
  };

  const handleRejectDetail = async (detailId: string) => {
    const { error } = await supabase
      .from('energy_production_details')
      .update({ status: 'rejected' })
      .eq('id', detailId);

    if (error) {
      toast.error('Failed to reject');
    } else {
      toast.success('Rejected successfully');
      if (selectedProducer) {
        fetchProducerDetails(selectedProducer.user_id);
      }
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <Leaf className="w-4 h-4 text-accent -ml-2" />
            <span className="font-display font-bold text-lg">Admin Dashboard</span>
          </div>
          <Button variant="ghost" onClick={handleSignOut}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/20">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{producers.length}</p>
                  <p className="text-sm text-muted-foreground">Total Producers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-accent/20">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{producers.filter(p => p.is_verified).length}</p>
                  <p className="text-sm text-muted-foreground">Verified</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-yellow-500/20">
                  <Clock className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{producers.filter(p => !p.is_verified).length}</p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Energy Producers
            </CardTitle>
            <CardDescription>Manage and verify energy producer applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {producers.map((producer) => (
                <div
                  key={producer.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 transition-colors gap-4"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      {producer.full_name?.[0]?.toUpperCase() || 'P'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium truncate">{producer.full_name || 'Unknown'}</span>
                        {producer.is_verified && (
                          <Badge variant="success" className="flex items-center gap-1 shrink-0">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{producer.email}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleViewProducer(producer)}>
                    View Details
                  </Button>
                </div>
              ))}
              {producers.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No producers registered yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedProducer?.full_name || 'Producer Details'}
                {selectedProducer?.is_verified && (
                  <Badge variant="success">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </DialogTitle>
              <DialogDescription>
                {selectedProducer?.email} • {selectedProducer?.company_name || 'No company'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Phone:</span>
                  <p>{selectedProducer?.phone || 'Not provided'}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Address:</span>
                  <p>{selectedProducer?.address || 'Not provided'}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4" />
                  Energy Production Details
                </h4>
                {producerDetails.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No energy details submitted yet</p>
                ) : (
                  <div className="space-y-3">
                    {producerDetails.map((detail) => {
                      const Icon = energyIcons[detail.energy_type];
                      return (
                        <div key={detail.id} className="p-4 rounded-lg bg-background border border-border">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg bg-primary/20">
                                <Icon className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium capitalize">{detail.energy_type} Energy</p>
                                <p className="text-sm text-muted-foreground">{detail.capacity_kw} kW • {detail.location}</p>
                                {detail.latitude && detail.longitude && (
                                  <a
                                    href={`https://www.google.com/maps?q=${detail.latitude},${detail.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-primary hover:underline flex items-center gap-1 mt-1"
                                  >
                                    <MapPin className="w-3 h-3" />
                                    View Location
                                  </a>
                                )}
                                {detail.description && (
                                  <p className="text-sm mt-1">{detail.description}</p>
                                )}
                                {detail.photo_url && (
                                  <div className="mt-2">
                                    <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                                      <ImageIcon className="w-3 h-3" />
                                      Installation Photo
                                    </p>
                                    <img
                                      src={detail.photo_url}
                                      alt="Installation"
                                      className="w-full max-w-xs h-32 object-cover rounded-lg border border-border"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                            <Badge
                              variant={
                                detail.status === 'approved' ? 'success' :
                                  detail.status === 'rejected' ? 'destructive' :
                                    'secondary'
                              }
                            >
                              {detail.status}
                            </Badge>
                          </div>
                          {detail.status === 'pending' && (
                            <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                              <Button
                                size="sm"
                                variant="glow"
                                onClick={() => handleApproveDetail(detail.id)}
                              >
                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                Approve & Generate Certificate
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleRejectDetail(detail.id)}
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}
                          {detail.status === 'approved' && (
                            <div className="mt-3 pt-3 border-t border-border">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  const cert = producerCertificates.find(c => c.energy_detail_id === detail.id);
                                  if (cert) {
                                    setViewCertificate(cert);
                                    setCertDialogOpen(true);
                                  } else {
                                    toast.error('Certificate not found');
                                  }
                                }}
                              >
                                <Award className="w-4 h-4 mr-2" />
                                View Certificate
                              </Button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={certDialogOpen} onOpenChange={setCertDialogOpen}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Certificate View</DialogTitle>
              <DialogDescription>
                Generated Certificate for {selectedProducer?.full_name}
              </DialogDescription>
            </DialogHeader>
            {viewCertificate && (
              <CertificateTemplate
                certificate={viewCertificate}
                producerName={selectedProducer?.full_name}
                companyName={selectedProducer?.company_name}
              />
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default AdminDashboard;
