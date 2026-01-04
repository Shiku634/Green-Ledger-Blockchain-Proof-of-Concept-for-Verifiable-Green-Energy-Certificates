import RECCertificate from "./RECCertificate";

const certificates = [
  {
    tokenId: "REC-2024-001847",
    energyAmount: 1,
    timestamp: "Jan 4, 2026 09:32 AM",
    prosumer: "0x7a23...f9d1",
    status: "minted" as const,
  },
  {
    tokenId: "REC-2024-001846",
    energyAmount: 1,
    timestamp: "Jan 4, 2026 08:15 AM",
    prosumer: "0x7a23...f9d1",
    status: "transferred" as const,
  },
  {
    tokenId: "REC-2024-001845",
    energyAmount: 1,
    timestamp: "Jan 4, 2026 07:48 AM",
    prosumer: "0x3b89...a2c4",
    status: "retired" as const,
  },
];

const CertificateGallery = () => {
  return (
    <section className="py-20 px-6 relative">
      {/* Background accent */}
      <div className="absolute inset-0 gradient-radial opacity-30" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">NFT-Based </span>
            <span className="text-gradient">Energy Certificates</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Each REC is a unique ERC-721 token representing 1 kWh of verified renewable energy, 
            ensuring complete traceability and preventing double-counting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div 
              key={cert.tokenId} 
              className="animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <RECCertificate {...cert} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificateGallery;
