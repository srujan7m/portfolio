import { USER } from "@/features/profile/data/user";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";
export function Contact() { return <Panel id="contact"><PanelHeader><PanelTitle>Contact</PanelTitle></PanelHeader><PanelContent><div className="flex flex-wrap gap-3 text-sm"><a className="rounded-full border border-border/60 px-4 py-2 hover:border-foreground" href={`mailto:${USER.email}`}>{USER.email}</a>{SOCIAL_LINKS.map((link) => <a key={link.title} className="rounded-full border border-border/60 px-4 py-2 hover:border-foreground" href={link.href} target="_blank" rel="noopener noreferrer">{link.title}</a>)}</div></PanelContent></Panel>; }
