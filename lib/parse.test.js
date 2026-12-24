import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { findActionItems } from "./parse.js";

const meetings = JSON.parse(readFileSync(new URL("../data/mock.json", import.meta.url)));

test("groups tasks by owner, A to Z", () => {
  const groups = findActionItems("@Davit fix bug\nchat\n@Ani send draft\n@Boris call\n- [ ] @ani: book room");
  assert.deepEqual(groups, [
    { owner: "Ani", tasks: ["send draft", "book room"] },
    { owner: "Boris", tasks: ["call"] },
    { owner: "Davit", tasks: ["fix bug"] },
  ]);
});

test("puts tasks with no owner first", () => {
  const groups = findActionItems("@Ani send draft\nTODO: book interviews");
  assert.deepEqual(groups[0], { owner: "No owner", tasks: ["book interviews"] });
});

test("a TODO that names a person goes to that person", () => {
  assert.deepEqual(findActionItems("TODO: @Ani send draft"), [{ owner: "Ani", tasks: ["send draft"] }]);
});

test("reads Armenian names", () => {
  assert.equal(findActionItems("@Անի ուղարկել նախագիծը")[0].owner, "Անի");
});

test("ignores other lines, emails and empty items", () => {
  assert.deepEqual(findActionItems("Hello\nwrite to ani@example.com\n@Ani\nTODO:\n\n"), []);
});

test("mock data has 8 meetings with the expected number of tasks", () => {
  assert.equal(meetings.length, 8);
  for (const { title, notes, taskCount } of meetings) {
    const found = findActionItems(notes).flatMap((group) => group.tasks).length;
    assert.equal(found, taskCount, title);
  }
});
