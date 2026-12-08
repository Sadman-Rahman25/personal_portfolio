import { featuredByView, groupOrderByView, projectData, projectGroups } from '../constants/index.js';

const byId = new Map(projectData.map((p) => [p.id, p]));
const groupById = new Map(projectGroups.map((g) => [g.id, g]));

// Groups in the view's order. A view with featured projects gets a "Featured Projects" group
// first; those projects are then left out of their usual groups, and empty groups are dropped.
export function orderedGroups(view) {
  const featured = featuredByView[view] ?? [];
  const groups = groupOrderByView[view].map((groupId) => {
    const group = groupById.get(groupId);
    const projects = group.projectIds.filter((id) => !featured.includes(id)).map((id) => byId.get(id));
    return { id: group.id, title: group.title, projects };
  });
  const lead = featured.length
    ? [{ id: 'featured', title: 'Featured Projects', projects: featured.map((id) => byId.get(id)) }]
    : [];
  return [...lead, ...groups].filter((g) => g.projects.length > 0);
}

export function projectLinks({ href, liveHref }) {
  const links = [];
  if (liveHref) links.push({ label: 'Live demo', href: liveHref });
  if (href) links.push({ label: 'View code', href });
  return links;
}
