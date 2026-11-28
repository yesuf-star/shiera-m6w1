
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseCliArgs } from "../src/utils/args.js";

describe("parseCliArgs", () => {
  it("parses the add command and todo title", () => {
    const result = parseCliArgs(["add", "Learn Node.js"]);

    assert.deepEqual(result, {
      command: "add",
      positional: ["Learn Node.js"],
      all: false,
      help: false
    });
  });

  it("parses the list command with --all", () => {
    const result = parseCliArgs(["list", "--all"]);

    assert.deepEqual(result, {
      command: "list",
      positional: [],
      all: true,
      help: false
    });
  });

  it("parses the help option", () => {
    const result = parseCliArgs(["--help"]);

    assert.deepEqual(result, {
      command: "",
      positional: [],
      all: false,
      help: true
    });
  });
});
