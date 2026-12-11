import { USER } from "@/features/profile/data/user";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";

export function About() {
  return (
    <Panel id="about" className="relative">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />
      <PanelHeader>
        <PanelTitle>About</PanelTitle>
      </PanelHeader>
      <PanelContent>
        <div className="relative rounded-lg border border-border/50 bg-linear-to-br from-muted/30 to-muted/10 p-4 animate-fade-in-up">
          <p className="text-muted-foreground leading-relaxed">{USER.about}</p>
          <h3 className="mt-5 text-sm font-semibold text-foreground">Recent highlights</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            {USER.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      </PanelContent>
    </Panel>
  );
}
