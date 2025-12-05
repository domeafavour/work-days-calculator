import path from "path";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { calc } from "./calc";
import { exportToExcel } from "./excel";

async function main() {
  const argv = await yargs(hideBin(process.argv))
    .command("$0 <path>", "Calculate work days", (yargs) => {
      return yargs
        .positional("path", {
          describe: "Path to the git repository",
          type: "string",
          demandOption: true,
        })
        .option("out", {
          alias: "o",
          type: "string",
          describe: "Output Excel file path",
        })
        .option("branch", {
          alias: "b",
          type: "string",
          default: "origin/develop",
          describe: "Git branch to analyze",
        });
    })
    .help().argv;

  const repoPath = path.resolve(argv.path as string);

  try {
    const output = await calc(repoPath, argv.branch as string);
    
    const outputPath = argv.out 
      ? path.resolve(argv.out as string)
      : path.resolve(process.cwd(), `work-days-report-${output.month}.xlsx`);

    await exportToExcel(output, outputPath);
    
    console.log(JSON.stringify(output, null, 2));
  } catch (error) {
    console.error("Error:", error);
  }
}

if (require.main === module) {
  main();
}
