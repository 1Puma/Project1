import { Cloud, Radio, Shield } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Cloud Engineer & Co-Founder at Sensitii
            </h3>

            <p className="text-muted-foreground">
              Hands-on experience designing, deploying, and supporting reliable
              cloud-based systems that improve efficiency, automation, and
              operational visibility. I build scalable infrastructure, validate
              system functionality, strengthen security controls, and translate
              business needs into practical technical solutions.
            </p>

            <p className="text-muted-foreground">
              Based in Dallas, TX. B.S. in Cloud & Network Engineering (WGU).
              Certified across CompTIA (Security+, Network+, Cloud+, A+,
              Project+), AWS Solutions Architect Associate, Azure Administrator
              (AZ-104), and ITIL 4 Foundation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a
                href="mailto:puravmaloo@gmail.com"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Email Me
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Cloud className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Cloud Infrastructure</h4>
                  <p className="text-muted-foreground">
                    AWS and Azure deployments, IaC, multi-region failover, and
                    cost-aware architecture.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Radio className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">IoT & Edge</h4>
                  <p className="text-muted-foreground">
                    LoRaWAN, MQTT telemetry, offline-first gateways, and
                    real-time alerting for commercial sites.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Security & Ops</h4>
                  <p className="text-muted-foreground">
                    IAM/RBAC, network segmentation, SAP SoD experience, and
                    audit-ready operational documentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
