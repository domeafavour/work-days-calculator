import path from "path";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { calc } from "./calc";

async function main() {
  const argv = await yargs(hideBin(process.argv))
    .command("$0 <path>", "Calculate work days", (yargs) => {
      return yargs.positional("path", {
        describe: "Path to the git repository",
        type: "string",
        demandOption: true,
      });
    })
    .help().argv;

  const repoPath = path.resolve(argv.path as string);

  try {
    const output = await calc(repoPath);
    console.log(JSON.stringify(output, null, 2));
  } catch (error) {
    console.error("Error:", error);
  }
}

if (require.main === module) {
  main();
}
