
import { parseCliArgs } from "./utils/args.js";
import { addCommand } from "./commands/add.js";
import { listCommand } from "./commands/list.js";
import { doneCommand } from "./commands/done.js";
import { removeCommand } from "./commands/remove.js";

function showHelp(): void {
  console.log(`
Todo CLI - A simple command-line todo application

Usage:
  todo add <title>       Add a new todo
  todo list              List pending todos
  todo list --all        List all todos
  todo done <id>         Mark a todo as completed
  todo remove <id>       Remove a todo
  todo --help            Show help

Examples:
  todo add "Learn Node.js"
  todo list
  todo list --all
  todo done abc12345
  todo remove abc12345
`);
}

async function main(): Promise<void> {
  try {
    const args = parseCliArgs(process.argv.slice(2));

    if (args.help || !args.command) {
      showHelp();
      return;
    }

    switch (args.command) {
      case "add":
        await addCommand(args.positional.join(" "));
        break;

      case "list":
        await listCommand(args.all);
        break;

      case "done":
        await doneCommand(args.positional[0] ?? "");
        break;

      case "remove":
        await removeCommand(args.positional[0] ?? "");
        break;

      default:
        console.error(`Unknown command: ${args.command}`);
        showHelp();
        process.exitCode = 2;
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : "An unexpected error occurred.");
    process.exitCode = 1;
  }
}

main();
