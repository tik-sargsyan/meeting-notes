export const NO_OWNER = "No owner";

const BULLET = /^\s*(?:[-*•]\s+)?(?:\[[ xX]?\]\s*)?/;
const TODO = /^todo\s*:\s*/i;
const OWNER = /^@([\p{L}\p{M}][\p{L}\p{M}'’-]*)\s*[:,]?\s+(.+)$/u;

// Read one line. Return { owner, task }, or null when it is not an action item.
export function parseLine(line) {
  const text = line.replace(BULLET, "").trim();
  const isTodo = TODO.test(text);
  const body = text.replace(TODO, "");

  const match = body.match(OWNER);
  if (match) return { owner: match[1], task: match[2] };
  if (isTodo && body) return { owner: NO_OWNER, task: body };
  return null;
}

// Turn raw notes into [{ owner, tasks }]: "No owner" first, then A to Z.
export function findActionItems(notes) {
  const groups = new Map();

  for (const line of notes.split(/\r?\n/)) {
    const item = parseLine(line);
    if (!item) continue;
    const key = item.owner.toLowerCase(); // @ani and @Ani are one person
    if (!groups.has(key)) groups.set(key, { owner: item.owner, tasks: [] });
    groups.get(key).tasks.push(item.task);
  }

  return [...groups.values()].sort((a, b) => {
    if (a.owner === NO_OWNER) return -1;
    if (b.owner === NO_OWNER) return 1;
    return a.owner.localeCompare(b.owner);
  });
}
