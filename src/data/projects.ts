import { BarChart3, Database, type LucideIcon } from "lucide-react";

export interface Project {
  number: string;
  title: string;
  description: string;
  technology: string;
  icon: LucideIcon;
  image?: string; // path inside /public, e.g. "/projects/bi-dashboard.png"
  imageAlt?: string;
  liveUrl?: string; // published Power BI report or live demo
  repoUrl?: string; // GitHub repository
}

export const projects: Project[] = [
  {
    number: "01",
    title: "Business Intelligence",
    description:
      "Interactive Power BI dashboards, data modelling and business performance reporting.",
    technology: "Power BI · DAX · Power Query",
    icon: BarChart3,
    // image: "/projects/bi-dashboard.png",
    // imageAlt: "Power BI dashboard showing business performance",
    // liveUrl: "https://app.powerbi.com/view?r=YOUR-REPORT-ID",
    // repoUrl: "https://github.com/tleonmarks/YOUR-REPO",
  },
  {
    number: "02",
    title: "IT Asset Management",
    description:
      "An IT asset management application covering asset lifecycle, allocation and reporting.",
    technology: "C# · ASP.NET Core · SQL Server",
    icon: Database,
    // image: "/projects/asset-management.png",
    // imageAlt: "IT asset management application dashboard",
    // repoUrl: "https://github.com/tleonmarks/YOUR-REPO",
  },
];