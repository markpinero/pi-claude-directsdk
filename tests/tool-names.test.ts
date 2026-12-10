import assert from "node:assert/strict";
import test from "node:test";
import { resolveToolName, toolPrefixedName } from "../src/request.ts";

const offered = ["read", "mcp__stub__echo"];

test("a call by the offered prefixed name resolves to the host tool", () => {
  assert.equal(resolveToolName(toolPrefixedName("read"), offered), "read");
  assert.equal(resolveToolName(toolPrefixedName("mcp__stub__echo"), offered), "mcp__stub__echo");
});

test("a call by the bare name resolves when the host offers that tool", () => {
  assert.equal(resolveToolName("mcp__stub__echo", offered), "mcp__stub__echo");
});

test("a call naming no current tool resolves to nothing", () => {
  assert.equal(resolveToolName("mcp__stub__gone", offered), null);
  assert.equal(resolveToolName(toolPrefixedName("gone"), offered), null);
  assert.equal(resolveToolName("", offered), null);
});
