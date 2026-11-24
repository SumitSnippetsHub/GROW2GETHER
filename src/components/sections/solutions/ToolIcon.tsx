import { TechMark } from "@/components/sections/technologies/marks";
import type { SolutionTool } from "@/data/solutions";

export function ToolIcon({ name }: { name: SolutionTool }) {
  return <TechMark name={name} className="size-[14px] shrink-0" />;
}
