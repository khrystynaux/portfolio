import { SiFigma, SiMaze, SiAnthropic, SiGithub, SiReact } from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { TbBrandAdobeXd } from "react-icons/tb";
import type { IconType } from "react-icons";
import type { JSX } from "react";


function SharePointIcon({ size = 20 }: { size?: number | string }): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* SharePoint — "S" mark inside a circle */}
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1.25 14.5H9a.75.75 0 0 1 0-1.5h4.25c.69 0 1.25-.56 1.25-1.25S13.94 12.5 13.25 12.5H11c-1.52 0-2.75-1.23-2.75-2.75S9.48 7 11 7h3.5a.75.75 0 0 1 0 1.5H11c-.69 0-1.25.56-1.25 1.25S10.31 11 11 11h2.25c1.52 0 2.75 1.23 2.75 2.75S14.77 16.5 13.25 16.5z" />
    </svg>
  );
}

export type ToolCategory = "Design" | "AI & prototyping" | "Development" | "Research" | "Systems" | "Collaboration";

export interface Tool {
  id: string;
  name: string;
  category: ToolCategory;
  /** Tools get their logo; skills (no Icon) show as plain tags */
  Icon?: IconType | (({ size }: { size?: number | string }) => JSX.Element);
}

export const tools: Tool[] = [
  // Design
  { id: "figma", name: "Figma (incl. Figma Make)", category: "Design", Icon: SiFigma },
  { id: "claude-design", name: "Claude Design", category: "Design", Icon: SiAnthropic },
  { id: "adobe-xd", name: "Adobe XD", category: "Design", Icon: TbBrandAdobeXd },
  // AI & prototyping
  { id: "claude-code", name: "Claude Code", category: "AI & prototyping", Icon: SiAnthropic },
  { id: "ai-prototyping", name: "AI-assisted prototyping", category: "AI & prototyping" },
  // Development
  { id: "react", name: "React", category: "Development", Icon: SiReact },
  { id: "github", name: "GitHub", category: "Development", Icon: SiGithub },
  // Research
  { id: "maze", name: "Maze", category: "Research", Icon: SiMaze },
  { id: "interviews", name: "User interviews", category: "Research" },
  { id: "usability", name: "Usability testing", category: "Research" },
  { id: "surveys", name: "Surveys", category: "Research" },
  { id: "workshops", name: "Workshops", category: "Research" },
  // Systems
  { id: "design-systems", name: "Design systems", category: "Systems" },
  { id: "accessibility", name: "Accessibility (WCAG)", category: "Systems" },
  // Collaboration
  { id: "azuredevops", name: "Azure DevOps", category: "Collaboration", Icon: VscAzureDevops },
  { id: "sharepoint", name: "SharePoint", category: "Collaboration", Icon: SharePointIcon },
];

export const categories: ToolCategory[] = ["Design", "AI & prototyping", "Development", "Research", "Systems", "Collaboration"];
