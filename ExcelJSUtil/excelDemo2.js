const ExcelJs = require('exceljs');

async function writeExcelTest(searchText, replaceText, change, filePath) {
    const workBook = new ExcelJs.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet('Sheet1');
    const output = await readExcelFile(workSheet, searchText);
    const cell = workSheet.getCell(output.row, output.column + change.coloumnChange);
    cell.value = replaceText;
    await workBook.xlsx.writeFile(filePath);
}

async function readExcelFile(workSheet, searchText) {
    let output = { row: -1, column: -1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = cellNumber;
            }
        })
    })
    return output;
}

writeExcelTest('Mango', 350, { rowChange: 0, coloumnChange: 2 }, String.raw`C:\Users\Hp\Downloads\excelTest.xlsx`);