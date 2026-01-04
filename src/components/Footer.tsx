import { Leaf, Github, FileText, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground">GreenREC</span>
              <p className="text-xs text-muted-foreground">Blockchain Energy Certification</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span className="text-sm">Whitepaper</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span className="text-sm">GitHub</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">Etherscan</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 GreenREC Proof of Concept. Built with Distributed Ledger Technology.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
