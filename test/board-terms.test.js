// Tests for board-terms.js, the Board's filter read as terms: node --test test/

import { test } from "node:test";
import assert from "node:assert/strict";
import { boardTypeOptions } from "../mods/alp/board-terms.js";

const FALLBACK = ["Bug", "Epic", "Story"];

test("the Type chips offer the organization's issue types in GitHub's order, then the others", () => {
  const options = boardTypeOptions(["Task", "Bug", "Security"], ["Bug", "Legacy"], "type:Chore", FALLBACK);
  assert.deepEqual(options, ["Task", "Bug", "Security", "Chore", "Legacy"]);
});

test("a board with no issue types offers the cards', the filter's and the fallback types", () => {
  assert.deepEqual(boardTypeOptions(null, ["Task"], "type:Chore", FALLBACK), ["Bug", "Chore", "Epic", "Story", "Task"]);
  assert.deepEqual(boardTypeOptions([], [], "", FALLBACK), ["Bug", "Epic", "Story"]);
});
