
import { parseArgs } from "node:util";

export type ParsedArgs = {
  command: string;
  positional: string[];
  all: boolean;
  help: boolean;
};

export function parseCliArgs(args: string[]): ParsedArgs {
  const { values, positionals } = parseArgs({ 
    args,
    options: {
      all: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false }
    },
    allowPositionals: true,
    strict: true
  });

  return {
    command: positionals[0] ?? "",
    positional: positionals.slice(1),
    all: values.all,
    help: values.help
  };
}
