import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileCode, Shield, Zap, Check } from "lucide-react";

const contractCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract GreenREC is ERC721 {
    uint256 private _tokenIds;
    
    struct Certificate {
        uint256 energyKwh;
        uint256 timestamp;
        address prosumer;
        string source;
    }
    
    mapping(uint256 => Certificate) public certificates;
    
    event RECMinted(
        uint256 indexed tokenId,
        address indexed prosumer,
        uint256 energyKwh
    );
    
    constructor() ERC721("GreenREC", "REC") {}
    
    function mintREC(
        address prosumer,
        uint256 energyKwh
    ) external returns (uint256) {
        _tokenIds++;
        uint256 newTokenId = _tokenIds;
        
        _mint(prosumer, newTokenId);
        
        certificates[newTokenId] = Certificate({
            energyKwh: energyKwh,
            timestamp: block.timestamp,
            prosumer: prosumer,
            source: "Solar PV"
        });
        
        emit RECMinted(newTokenId, prosumer, energyKwh);
        return newTokenId;
    }
}`;

const features = [
  {
    icon: Shield,
    title: "ERC-721 Standard",
    description: "Each REC is a unique, non-fungible token ensuring no double-counting",
  },
  {
    icon: Zap,
    title: "Automatic Minting",
    description: "Smart contract triggers when smart meter reports exported energy",
  },
  {
    icon: Check,
    title: "Immutable Records",
    description: "Certificate data permanently stored on-chain with full provenance",
  },
];

const SmartContractView = () => {
  return (
    <section className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Smart Contract </span>
            <span className="text-gradient">Architecture</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The GreenREC contract automatically issues NFT certificates 
            when renewable energy is exported to the grid.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Code View */}
          <Card variant="glass" className="overflow-hidden">
            <CardHeader className="border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-primary" />
                <CardTitle className="text-base font-mono">GreenREC.sol</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <pre className="p-4 overflow-x-auto text-sm font-mono text-muted-foreground leading-relaxed">
                <code>{contractCode}</code>
              </pre>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="space-y-6">
            <Card variant="blockchain" className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Contract Features</h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div 
                    key={feature.title}
                    className="flex gap-4 animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contract Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card variant="glass" className="p-4 text-center">
                <div className="text-2xl font-bold text-gradient">847</div>
                <div className="text-sm text-muted-foreground">Total Minted</div>
              </Card>
              <Card variant="glass" className="p-4 text-center">
                <div className="text-2xl font-bold text-gradient">~0.003</div>
                <div className="text-sm text-muted-foreground">ETH per Mint</div>
              </Card>
              <Card variant="glass" className="p-4 text-center">
                <div className="text-2xl font-bold text-gradient">156</div>
                <div className="text-sm text-muted-foreground">Active Prosumers</div>
              </Card>
              <Card variant="glass" className="p-4 text-center">
                <div className="text-2xl font-bold text-gradient">92</div>
                <div className="text-sm text-muted-foreground">Consumers</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartContractView;
