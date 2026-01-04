import Hero from "@/components/Hero";
import EnergyDashboard from "@/components/EnergyDashboard";
import CertificateGallery from "@/components/CertificateGallery";
import TransactionLedger from "@/components/TransactionLedger";
import SmartContractView from "@/components/SmartContractView";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <EnergyDashboard />
      <CertificateGallery />
      <TransactionLedger />
      <SmartContractView />
      <Footer />
    </main>
  );
};

export default Index;
