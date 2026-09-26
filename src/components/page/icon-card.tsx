import {
  BookOpen,
  Bot,
  CalendarClock,
  ChartColumn,
  ClipboardList,
  Cloud,
  Code2,
  Component,
  Database,
  Factory,
  FileCheck2,
  FileSearch,
  Files,
  FlaskConical,
  Gauge,
  GitMerge,
  Globe,
  GraduationCap,
  Handshake,
  KeyRound,
  Landmark,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Lightbulb,
  Map as MapIcon,
  Megaphone,
  Mic,
  Network,
  Newspaper,
  Palette,
  PenTool,
  Plug,
  Presentation,
  Scale,
  School,
  Server,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCog,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/types";
import { cardStatic } from "@/components/page/shared";
import { cn } from "@/lib/utils";

const icons: Record<IconName, LucideIcon> = {
  zap: Zap,
  target: Target,
  map: MapIcon,
  handshake: Handshake,
  "file-check": FileCheck2,
  plug: Plug,
  code: Code2,
  bot: Bot,
  "calendar-clock": CalendarClock,
  server: Server,
  "life-buoy": LifeBuoy,
  "user-cog": UserCog,
  "book-open": BookOpen,
  "pen-tool": PenTool,
  mic: Mic,
  "graduation-cap": GraduationCap,
  "key-round": KeyRound,
  cloud: Cloud,
  network: Network,
  flask: FlaskConical,
  "file-search": FileSearch,
  "clipboard-list": ClipboardList,
  "layout-dashboard": LayoutDashboard,
  factory: Factory,
  gauge: Gauge,
  "trending-up": TrendingUp,
  "shield-check": ShieldCheck,
  workflow: Workflow,
  landmark: Landmark,
  layers: Layers,
  scale: Scale,
  files: Files,
  school: School,
  presentation: Presentation,
  "chart-column": ChartColumn,
  megaphone: Megaphone,
  newspaper: Newspaper,
  lightbulb: Lightbulb,
  database: Database,
  component: Component,
  palette: Palette,
  "git-merge": GitMerge,
  globe: Globe,
};

/**
 * Icon in an --accent-soft tile, h3, text: engagement formats, industry use
 * cases (UseCaseCard) and the features of the open hubs.
 *
 *   <IconCard icon="bot" title="…" text="…" />
 */
export function IconCard({
  icon,
  title,
  text,
  className,
}: {
  icon: IconName;
  title: string;
  text: string;
  className?: string;
}) {
  const Icon = icons[icon];
  return (
    <div className={cn(cardStatic, "h-full p-4.5 md:p-5", className)}>
      <span className="grid size-11 place-items-center rounded-sm bg-accent-soft text-accent-text">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="mt-4.5 type-h3 text-ink">{title}</h3>
      <p className="mt-3 text-ink-2">{text}</p>
    </div>
  );
}
