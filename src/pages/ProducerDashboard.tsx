import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  LogOut, Plus, CheckCircle2, Clock, XCircle, Award,
  Zap, Leaf, Sun, Wind, Droplets, Flame, ThermometerSun, MapPin, Upload, Image, Download
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CertificateTemplate } from '@/components/CertificateTemplate';

type EnergyType = 'solar' | 'wind' | 'hydro' | 'biomass' | 'geothermal';

interface EnergyDetail {
  id: string;
  energy_type: EnergyType;
  capacity_kw: number;
  location: string;
  latitude: number | null;
  longitude: number | null;
  photo_url: string | null;
  installation_date: string | null;
  description: string | null;
  status: string;
  created_at: string;
}

interface Certificate {
  id: string;
  certificate_number: string;
  energy_type: EnergyType;
  capacity_kw: number;
  issued_at: string;
  blockchain_hash: string | null;
}

interface Profile {
  id: string;
  full_name: string | null;
  company_name: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  is_verified: boolean;
}

const energyIcons = {
  solar: Sun,
  wind: Wind,
  hydro: Droplets,
  biomass: Flame,
  geothermal: ThermometerSun,
};

const ProducerDashboard = () => {
  const navigate = useNavigate();
  const { user, signOut, isLoading } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [energyDetails, setEnergyDetails] = useState<EnergyDetail[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [certificateDialogOpen, setCertificateDialogOpen] = useState(false);

  // Form states
  const [energyType, setEnergyType] = useState<EnergyType>('solar');
  const [capacity, setCapacity] = useState('');
  const [location, setLocation] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [installDate, setInstallDate] = useState('');
  const [description, setDescription] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile form states
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    const [profileRes, detailsRes, certsRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
      supabase.from('energy_production_details').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('certificates').select('*').eq('producer_id', user.id).order('issued_at', { ascending: false }),
    ]);

    if (profileRes.data) {
      setProfile(profileRes.data);
      setFullName(profileRes.data.full_name || '');
      setCompanyName(profileRes.data.company_name || '');
      setPhone(profileRes.data.phone || '');
      setAddress(profileRes.data.address || '');
    }
    if (detailsRes.data) setEnergyDetails(detailsRes.data);
    if (certsRes.data) setCertificates(certsRes.data);
    setLoading(false);
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }
    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toFixed(6));
        setLongitude(position.coords.longitude.toFixed(6));
        setGettingLocation(false);
        toast.success('Location captured successfully');
      },
      (error) => {
        setGettingLocation(false);
        toast.error('Unable to get location: ' + error.message);
      }
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Photo must be less than 5MB');
        return;
      }
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadPhoto = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${user?.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('energy-photos')
      .upload(fileName, file);

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return null;
    }

    const { data } = supabase.storage.from('energy-photos').getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleAddEnergyDetail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);

    let photoUrl = null;
    if (photoFile) {
      photoUrl = await uploadPhoto(photoFile);
      if (!photoUrl) {
        toast.error('Failed to upload photo');
        setSubmitting(false);
        return;
      }
    }

    const { error } = await supabase.from('energy_production_details').insert({
      user_id: user.id,
      energy_type: energyType,
      capacity_kw: parseFloat(capacity),
      location,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      photo_url: photoUrl,
      installation_date: installDate || null,
      description: description || null,
    });

    if (error) {
      toast.error('Failed to add energy details');
    } else {
      toast.success('Energy details submitted for review');
      setDialogOpen(false);
      resetForm();
      fetchData();
    }
    setSubmitting(false);
  };

  const resetForm = () => {
    setEnergyType('solar');
    setCapacity('');
    setLocation('');
    setLatitude('');
    setLongitude('');
    setInstallDate('');
    setDescription('');
    setPhotoFile(null);
    setPhotoPreview(null);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);

    const { error } = await supabase.from('profiles').update({
      full_name: fullName,
      company_name: companyName,
      phone,
      address,
    }).eq('user_id', user.id);

    if (error) {
      toast.error('Failed to update profile');
    } else {
      toast.success('Profile updated');
      setProfileDialogOpen(false);
      fetchData();
    }
    setSubmitting(false);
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
            <span className="font-display font-bold text-lg">Producer Dashboard</span>
            {profile?.is_verified && (
              <Badge variant="success" className="ml-2">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Dialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">Edit Profile</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Update Profile</DialogTitle>
                  <DialogDescription>Update your producer information</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleUpdateProfile} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Address</Label>
                    <Input value={address} onChange={(e) => setAddress(e.target.value)} />
                  </div>
                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? 'Saving...' : 'Save Changes'}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Button variant="ghost" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/20">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{energyDetails.length}</p>
                  <p className="text-sm text-muted-foreground">Energy Sources</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-accent/20">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{certificates.length}</p>
                  <p className="text-sm text-muted-foreground">Certificates</p>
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
                  <p className="text-2xl font-bold">
                    {energyDetails.filter(d => d.status === 'pending').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pending Approval</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Energy Production</CardTitle>
                <CardDescription>Your registered energy sources</CardDescription>
              </div>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="glow" size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Energy
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Energy Production</DialogTitle>
                    <DialogDescription>Register a new energy source for certification</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddEnergyDetail} className="space-y-4 mt-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div className="space-y-2">
                      <Label>Energy Type</Label>
                      <Select value={energyType} onValueChange={(v) => setEnergyType(v as EnergyType)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="solar">Solar Energy</SelectItem>
                          <SelectItem value="wind">Wind Energy</SelectItem>
                          <SelectItem value="hydro">Hydro Energy</SelectItem>
                          <SelectItem value="biomass">Biomass Energy</SelectItem>
                          <SelectItem value="geothermal">Geothermal Energy</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Capacity (kW)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Location Name</Label>
                      <Input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Rooftop Solar Panel - Main Building"
                        required
                      />
                    </div>

                    {/* GPS Coordinates */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        GPS Coordinates
                      </Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          type="number"
                          step="any"
                          placeholder="Latitude"
                          value={latitude}
                          onChange={(e) => setLatitude(e.target.value)}
                        />
                        <Input
                          type="number"
                          step="any"
                          placeholder="Longitude"
                          value={longitude}
                          onChange={(e) => setLongitude(e.target.value)}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleGetCurrentLocation}
                        disabled={gettingLocation}
                        className="w-full"
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        {gettingLocation ? 'Getting Location...' : 'Use My Current Location'}
                      </Button>
                      {latitude && longitude && (
                        <a
                          href={`https://www.google.com/maps?q=${latitude},${longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline flex items-center gap-1"
                        >
                          <MapPin className="w-3 h-3" />
                          View on Google Maps
                        </a>
                      )}
                    </div>

                    {/* Photo Upload */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Image className="w-4 h-4" />
                        Installation Photo
                      </Label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                      {photoPreview ? (
                        <div className="relative">
                          <img
                            src={photoPreview}
                            alt="Preview"
                            className="w-full h-40 object-cover rounded-lg border border-border"
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="absolute bottom-2 right-2"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            Change Photo
                          </Button>
                        </div>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full h-24 border-dashed"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Upload className="w-6 h-6" />
                            <span className="text-sm">Upload Photo (Max 5MB)</span>
                          </div>
                        </Button>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Installation Date (Optional)</Label>
                      <Input
                        type="date"
                        value={installDate}
                        onChange={(e) => setInstallDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description (Optional)</Label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>
                    <Button type="submit" className="w-full" variant="glow" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit for Review'}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {energyDetails.map((detail) => {
                  const Icon = energyIcons[detail.energy_type];
                  return (
                    <div key={detail.id} className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 w-full">
                          {detail.photo_url ? (
                            <img
                              src={detail.photo_url}
                              alt={detail.location}
                              className="w-16 h-16 object-cover rounded-lg border border-border"
                            />
                          ) : (
                            <div className="p-2 rounded-lg bg-primary/20">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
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
                          </div>
                        </div>
                        <Badge
                          variant={
                            detail.status === 'approved' ? 'success' :
                              detail.status === 'rejected' ? 'destructive' :
                                'secondary'
                          }
                          className="shrink-0 mt-2 sm:mt-0"
                        >
                          {detail.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {detail.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                          {detail.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {detail.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
                {energyDetails.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No energy sources registered yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                REC Certificates
              </CardTitle>
              <CardDescription>Your issued Renewable Energy Certificates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {certificates.map((cert) => {
                  const Icon = energyIcons[cert.energy_type];
                  return (
                    <div key={cert.id} className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                      <div className="flex flex-col sm:flex-row items-start gap-3">
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-mono text-sm font-semibold text-primary break-all">{cert.certificate_number}</p>
                          <p className="text-sm capitalize">{cert.energy_type} • {cert.capacity_kw} kW</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Issued: {new Date(cert.issued_at).toLocaleDateString()}
                          </p>
                          {cert.blockchain_hash && (
                            <p className="text-xs text-muted-foreground font-mono truncate mt-1">
                              Hash: {cert.blockchain_hash.substring(0, 20)}...
                            </p>
                          )}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full sm:w-auto mt-2 sm:mt-0"
                          onClick={() => {
                            setSelectedCertificate(cert);
                            setCertificateDialogOpen(true);
                          }}
                        >
                          <Award className="w-4 h-4 mr-2" />
                          View Certificate
                        </Button>
                      </div>
                    </div>
                  );
                })}
                {certificates.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No certificates issued yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog open={certificateDialogOpen} onOpenChange={setCertificateDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Energy Certificate</DialogTitle>
            <DialogDescription>
              Official Renewable Energy Certificate
            </DialogDescription>
          </DialogHeader>

          {selectedCertificate && (
            <CertificateTemplate
              certificate={selectedCertificate}
              producerName={profile?.full_name}
              companyName={profile?.company_name}
            />
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default ProducerDashboard;
