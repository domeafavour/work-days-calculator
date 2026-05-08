---
name: calc-work-days
description: "Calculate the work days of the previous month from a git repository using the `calc` command-line tool."
---

# Calculate Work Days Skill

This skill provides a reusable workflow for calculating the work days of the previous month from a git repository using the `calc` command-line tool. It guides the user through the process, including options for exporting results to Excel and customizing the output file name.

## Workflow Steps

1. **Specify Repository Path**: Prompt the user to provide the paths to the git repositories to analyze and the author.
2. **Ask for Author**: Prompt the user to specify the author whose work days they want to calculate.
3. **Ask for Total Days**: Prompt the user to specify the total number of work days in the previous month (default: 22).
4. **Select Branch (Optional)**: Allow the user to specify a git branch (default: `origin/develop`).
5. **Choose Output Options**:
   - Whether to export the results to an Excel file (`--excel`/`-e` flag).
   - Optionally specify the output file path (`--out`/`-o`).
   - If not specified, the output file name will include the repository name and month.
6. **Run Calculation**: Execute the `calc` command one by one for each repository with the chosen options.
   `pnpm calc <repository_path> --branch <branch> -o <output_file>`
7. **Review Results**: Display the calculated work days in JSON format and, if enabled, confirm the Excel export location.
8. **Adjust Output**: If the sum of work days does not match the specified total, adjust the distribution according to these rules:
   - The sum of all repositories must equal the specified total.
   - Each repository's work days must be a multiple of 0.5.
   - Fixed values can be set for specific repositories; the remainder is distributed among others.
   - By default, remaining days are distributed as evenly as possible; any remainder is assigned to earlier repositories.
   - You may specify ordering constraints (e.g., repo A > repo B).
   - On any new constraint, recalculate to satisfy all rules and the total.
9. **Completion**: Confirm the completion of the workflow and provide any additional resources or next steps.

## Output Example

```
original:
{
   "repo-a": 8,
   "repo-b": 7,
   "repo-c": 6,
   "repo-d": 1,
}

adjusted:
{
   "repo-a": 8,
   "repo-b": 7.5,
   "repo-c": 6,
   "repo-d": 0.5,
}

```

## Prompt Example

```
Calculate work days for these paths:
/Users/johndoe/projects/repo-a
/Users/johndoe/projects/repo-b
/Users/johndoe/projects/repo-c
/Users/johndoe/projects/repo-d
```
