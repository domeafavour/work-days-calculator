import ExcelJS from 'exceljs';
import { getDaysInMonth, format, parse } from 'date-fns';

interface CalcOutput {
  month: string;
  data: {
    author: string;
    records: Record<string, number>;
  }[];
}

export async function exportToExcel(data: CalcOutput, outputPath: string) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Work Days');

  // Parse month string "YYYY-MM"
  const monthDate = parse(data.month, 'yyyy-MM', new Date());
  const daysInMonth = getDaysInMonth(monthDate);
  
  // 1. Generate all potential days
  const allDays: { dateStr: string, headerStr: string }[] = [];
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const headerStr = format(date, 'yyyy-MM-d');
    allDays.push({ dateStr, headerStr });
  }

  // 2. Filter days where at least one person has commits
  const validDays = allDays.filter(day => {
    return data.data.some(item => (item.records[day.dateStr] || 0) > 0);
  });

  // Generate headers
  const headers = ['', 'Author'];
  const days: string[] = [];
  
  for (const day of validDays) {
    days.push(day.dateStr);
    headers.push(day.headerStr);
  }
  headers.push('Active Days');

  const headerRow = worksheet.addRow(headers);
  headerRow.font = { bold: true };
  
  // Freeze first row and first two columns
  worksheet.views = [
    { state: 'frozen', xSplit: 2, ySplit: 1 }
  ];

  // Add data rows
  data.data.forEach((item, index) => {
    const row: (string | number)[] = [index + 1, item.author];
    
    for (const day of days) {
      const count = item.records[day] || 0;
      row.push(count); // Show 0 as is
    }
    
    const addedRow = worksheet.addRow(row);

    // Add formula for Active Days
    if (days.length > 0) {
      const startCol = 3;
      const endCol = 2 + days.length;
      const activeDaysCol = endCol + 1;
      
      const startAddr = worksheet.getCell(addedRow.number, startCol).address;
      const endAddr = worksheet.getCell(addedRow.number, endCol).address;
      
      // Calculate value in code as fallback/initial value
      const activeCount = days.filter(day => (item.records[day] || 0) > 0).length;

      addedRow.getCell(activeDaysCol).value = {
        formula: `COUNTIF(${startAddr}:${endAddr}, ">0")`,
        result: activeCount
      };
    }
  });

  // Styling
  worksheet.getColumn(1).width = 5; // Index column width
  worksheet.getColumn(2).width = 20; // Author column width
  
  // Set width for day columns
  for (let i = 3; i <= headers.length - 1; i++) {
    worksheet.getColumn(i).width = 12;
  }
  // Set width for Active Days column
  worksheet.getColumn(headers.length).width = 15;

  // Add borders and alignment to all cells
  worksheet.eachRow((row) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
    });
  });

  await workbook.xlsx.writeFile(outputPath);
  console.log(`Excel report saved to: ${outputPath}`);
}
