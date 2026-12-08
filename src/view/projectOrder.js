import { groupOrderByView, projectData, projectGroups } from '../constants/index.js';

const byId = new Map(projectData.map((p) => [p.id, p]));
const groupById = new Map(projectGroups.map((g) => [g.id, g]));

// Groups in the view's order. In industry view, projects with a live demo come first (stable).
export function orderedGroups(view) {
  return groupOrderByView[view].map((groupId) => {
    const group = groupById.get(groupId);
    const projects = group.projectIds.map((id) => byId.get(id));
    if (view === 'industry') projects.sort((a, b) => Number(Boolean(b.liveHref)) - Number(Boolean(a.liveHref)));
    return { id: group.id, title: group.title, projects };
  });
}

export function projectLinks({ href, liveHref }) {
  const links = [];
  if (liveHref) links.push({ label: 'Live demo', href: liveHref });
  if (href) links.push({ label: 'View code', href });
  return links;
}
