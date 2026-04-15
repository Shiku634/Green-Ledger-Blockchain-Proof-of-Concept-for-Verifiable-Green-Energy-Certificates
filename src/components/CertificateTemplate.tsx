import React from 'react';
import { Award, Zap, CheckCircle2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Define icons map locally or import it if it's shared
// For now, I'll allow passing the icon component or just render based on type string used in parent
import { Sun, Wind, Droplets, Flame, ThermometerSun } from 'lucide-react';

const energyIcons = {
    solar: Sun,
    wind: Wind,
    hydro: Droplets,
    biomass: Flame,
    geothermal: ThermometerSun,
};

interface CertificateTemplateProps {
    certificate: {
        certificate_number: string;
        energy_type: 'solar' | 'wind' | 'hydro' | 'biomass' | 'geothermal';
        capacity_kw: number;
        issued_at: string;
        blockchain_hash: string | null;
    };
    producerName?: string | null;
    companyName?: string | null;
}

export const CertificateTemplate: React.FC<CertificateTemplateProps> = ({
    certificate,
    producerName,
    companyName
}) => {
    return (
        <div className="mt-4 p-8 border-8 border-double border-primary/20 rounded-lg bg-card relative overflow-hidden print:border-4 print:p-4">
            {/* Watermark/Background decoration */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                <Award className="w-96 h-96" />
            </div>

            <div className="relative z-10 text-center space-y-6">
                <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-full bg-primary/10 border-2 border-primary/20">
                        <Zap className="w-12 h-12 text-primary" />
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-display font-bold text-primary tracking-wider uppercase mb-2">
                        Renewable Energy Certificate
                    </h2>
                    <p className="text-muted-foreground">
                        This certifies that
                    </p>
                </div>

                <div className="py-4 border-y border-dashed border-border">
                    <h3 className="text-2xl font-bold mb-2">
                        {producerName || 'Energy Producer'}
                    </h3>
                    <p className="text-lg text-muted-foreground">
                        {companyName}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 text-left max-w-lg mx-auto print:gap-4">
                    <div>
                        <span className="text-sm text-muted-foreground block mb-1">Energy Type</span>
                        <p className="font-semibold capitalize flex items-center gap-2">
                            {React.createElement(energyIcons[certificate.energy_type], { className: "w-4 h-4" })}
                            {certificate.energy_type}
                        </p>
                    </div>
                    <div>
                        <span className="text-sm text-muted-foreground block mb-1">Capacity</span>
                        <p className="font-semibold">{certificate.capacity_kw} kW</p>
                    </div>
                    <div>
                        <span className="text-sm text-muted-foreground block mb-1">Certificate Number</span>
                        <p className="font-mono text-xs">{certificate.certificate_number}</p>
                    </div>
                    <div>
                        <span className="text-sm text-muted-foreground block mb-1">Issue Date</span>
                        <p className="font-semibold">{new Date(certificate.issued_at).toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border">
                    <p className="text-xs text-muted-foreground font-mono break-all">
                        Blockchain Hash: {certificate.blockchain_hash}
                    </p>
                    <div className="flex justify-center mt-4">
                        <Badge variant="outline" className="px-4 py-1 border-primary/50 text-primary">
                            <CheckCircle2 className="w-3 h-3 mr-2" />
                            Verified & Authenticated
                        </Badge>
                    </div>
                </div>

                <div className="flex justify-center gap-4 mt-8 no-print">
                    <Button onClick={() => window.print()} variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Print / Download
                    </Button>
                </div>
            </div>
        </div>
    );
};
