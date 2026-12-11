import { ACHIEVEMENTS } from "@/features/profile/data/profile-details";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";

function DetailList({ id, title, items }: { id: string; title: string; items: string[] }) {
  return <Panel id={id}><PanelHeader><PanelTitle>{title}</PanelTitle></PanelHeader><PanelContent><ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">{items.map((item) => <li key={item} className="rounded-lg border border-border/50 bg-muted/20 p-3">{item}</li>)}</ul></PanelContent></Panel>;
}
export function ProfileDetails() { return <DetailList id="achievements" title="Achievements" items={ACHIEVEMENTS} />; }
