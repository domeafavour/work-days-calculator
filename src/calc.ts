import { endOfMonth, format, startOfMonth, subMonths } from "date-fns";
import simpleGit from "simple-git";

export async function calc(repoPath: string, branch: string = "origin/develop") {
  console.log(`Analyzing repository at: ${repoPath}`);

  const git = simpleGit(repoPath);

  // Calculate previous month range
  const now = new Date();
  const lastMonthDate = subMonths(now, 1);
  const startDate = startOfMonth(lastMonthDate);
  const endDate = endOfMonth(lastMonthDate);

  const since = format(startDate, "yyyy-MM-dd 00:00:00");
  const until = format(endDate, "yyyy-MM-dd 23:59:59");
  const monthLabel = format(startDate, "yyyy-MM");

  console.log(`Time range: ${since} to ${until}`);

  // 1. Execute git fetch
  console.log("Executing git fetch...");
  await git.fetch();

  // 2. Get logs
  console.log(`Getting commit records from ${branch}...`);

  const logResult = await git.raw([
    "log",
    branch,
    `--since=${since}`,
    `--until=${until}`,
    "--format=%an^^^^^%cd", // Author Name ^^^^^ Commit Date
    "--date=iso",
  ]);

  // Parse the raw log output
  const lines = logResult.split("\n").filter((line) => line.trim() !== "");

  // Structure: Author -> Date -> Count
  const stats: Record<string, Record<string, number>> = {};

  for (const line of lines) {
    const [author, dateStr] = line.split("^^^^^");
    if (author && dateStr) {
      const trimmedAuthor = author.trim();
      // Parse date to YYYY-MM-DD
      const dateObj = new Date(dateStr);
      const dateKey = format(dateObj, "yyyy-MM-dd");

      if (!stats[trimmedAuthor]) {
        stats[trimmedAuthor] = {};
      }
      stats[trimmedAuthor][dateKey] = (stats[trimmedAuthor][dateKey] || 0) + 1;
    }
  }

  // 4. Output JSON
  const data = Object.entries(stats).map(([author, records]) => ({
    author,
    records,
  }));

  return {
    month: monthLabel,
    data,
  };
}
