# Work Days Calculator

这是一个用于统计 Git 仓库中每位作者每日提交记录的工具。它会分析指定仓库分支（默认`origin/develop`）上一个自然月的提交日志，并生成 JSON 统计结果和 Excel 报表。

## 功能特性

- **自动统计**: 自动计算上一个自然月（例如当前是 12 月，则统计 11 月）的提交数据。
- **每日记录**: 统计每位作者每一天的提交次数。
- **Excel 报表**:
  - 自动生成 Excel 文件 (`.xlsx`)。
  - **智能过滤**: 自动隐藏没有任何人提交代码的日期列。
  - **活跃天数**: 包含 "Active Days" 列，统计每位作者有提交记录的天数（使用 Excel 公式）。
  - **格式化**: 包含边框、居中对齐、冻结首行和前两列，方便查看。
- **JSON 输出**: 在控制台输出详细的 JSON 格式统计数据。

## 安装

确保你已经安装了 [Node.js](https://nodejs.org/) 和 [pnpm](https://pnpm.io/)。

1. 克隆项目到本地。
2. 安装依赖：

```bash
pnpm install
```

## 使用方法

使用 `pnpm run calc` 命令运行工具，并指定要分析的 Git 仓库路径。

### 基本用法

```bash
pnpm run calc /path/to/your/git/repository
```

### 指定输出路径

默认情况下，Excel 报表会生成在当前目录下，文件名为 `work-days-report-YYYY-MM.xlsx`。你可以使用 `--out` (或 `-o`) 参数指定输出路径。

```bash
pnpm run calc /path/to/repo --out ./reports/my-report.xlsx
```

### 指定分支

默认情况下，工具会分析 `origin/develop` 分支。你可以使用 `--branch` (或 `-b`) 参数指定其他分支。

```bash
pnpm run calc /path/to/repo --branch origin/main
```

## 输出示例

### 控制台 JSON 输出

```json
{
  "month": "2025-11",
  "data": [
    {
      "author": "Bob",
      "records": {
        "2025-11-01": 3,
        "2025-11-05": 1
      }
    },
    {
      "author": "Alice",
      "records": {
        "2025-11-01": 10,
        "2025-11-02": 5
      }
    }
  ]
}
```

### Excel 报表

生成的 Excel 文件包含以下列：

- **序号**: 自动生成的序号。
- **Author**: 提交者名字。
- **日期列** (e.g., 2025-11-1): 每天的提交数量（仅显示有提交活动的日期）。
- **Active Days**: 该作者在当月有提交记录的总天数。

## 开发

- **语言**: TypeScript
- **核心库**:
  - `simple-git`: 用于执行 Git 命令。
  - `exceljs`: 用于生成 Excel 文件。
  - `yargs`: 用于解析命令行参数。
  - `date-fns`: 用于日期处理。

```bash
# 运行开发模式
pnpm run calc <path>
```
