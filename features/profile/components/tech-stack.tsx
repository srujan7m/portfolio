import { TECH_STACK } from "@/features/profile/data/tech-stack";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";
import { TechIcons } from "@/components/tech-icons";
import { FadeInStagger, FadeInStaggerItem } from "@/components/fade-in";

export function TechStack() {
  const groups = TECH_STACK.reduce<Record<string, typeof TECH_STACK>>((all, tech) => {
    const category = tech.categories[0];
    (all[category] ??= []).push(tech);
    return all;
  }, {});
  return (
    <Panel id="tech-stack">
      <PanelHeader>
        <PanelTitle>Tech Stack</PanelTitle>
      </PanelHeader>
      <PanelContent>
        <FadeInStagger staggerDelay={0.05}>
          <div className="space-y-5">
            {Object.entries(groups).map(([category, items]) => <div key={category}><h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{category}</h3><div className="flex flex-wrap gap-2">{items.map((tech) => {
              const Icon = TechIcons[tech.key as keyof typeof TechIcons];
              return (
                <FadeInStaggerItem key={`${tech.key}-${tech.title}`}>
                  <span
                    className="group inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:bg-linear-to-r hover:from-blue-500/10 hover:to-purple-500/10 hover:border-blue-500/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
                    title={tech.categories.join(", ")}
                  >
                    {Icon && <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />}
                    <span className="group-hover:font-semibold transition-all">{tech.title}</span>
                  </span>
                </FadeInStaggerItem>
              );
            })}</div></div>)}
          </div>
        </FadeInStagger>
      </PanelContent>
    </Panel>
  );
}
