import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  { name: "AWS (EC2, S3, IAM, Route 53, VPC)", level: 90, category: "cloud" },
  { name: "Azure (Entra ID, NSGs, AZ-104)", level: 80, category: "cloud" },
  { name: "CloudWatch & Monitoring", level: 85, category: "cloud" },
  { name: "IaC (Terraform / CDK)", level: 75, category: "cloud" },
  { name: "Node.js & REST APIs", level: 85, category: "automation" },
  { name: "PowerShell & Bash", level: 85, category: "automation" },
  { name: "Git / GitHub & CI/CD", level: 90, category: "automation" },
  { name: "n8n / Workflow Automation", level: 80, category: "automation" },
  { name: "IoT Telemetry & MQTT", level: 85, category: "ops" },
  { name: "Real-time Alerting", level: 90, category: "ops" },
  { name: "Runbooks & Audit Docs", level: 85, category: "ops" },
  { name: "Next.js / React", level: 80, category: "ops" },
  { name: "VPC / Subnets / Firewalls", level: 85, category: "security" },
  { name: "MFA / RBAC / IAM", level: 90, category: "security" },
  { name: "SSH / TLS Secure Connectivity", level: 85, category: "security" },
  { name: "SAP GRC / SoD Awareness", level: 70, category: "security" },
];

const categories = ["all", "cloud", "automation", "ops", "security"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
