// 2 - ways to handle the reading of the excel file 

const ExcelJs = require('exceljs');

const workBook = new ExcelJs.Workbook();
workBook.xlsx.readFile(String.raw`C:\Users\Hp\Downloads\excelDownloadTest.xlsx`).then(function () {
    const workSheet = workBook.getWorksheet('Sheet1');
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            console.log(cell.value);
        })
    })
})

// Using Async and Await

const workbook = new ExcelJs.Workbook();
async function excelSheet() {
    await workbook.xlsx.readFile(String.raw`C:\Users\Hp\Downloads\excelDownloadTest.xlsx`);
    const worksheet = workbook.getWorksheet('Sheet2');
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            console.log(cell.value);
        })
    })
}

excelSheet();

// Write the values to the excel sheet 

const wrkbk = new ExcelJs.Workbook();
async function writeExcel() {
    await wrkbk.xlsx.readFile(String.raw`C:\Users\Hp\Downloads\excelDownloadTest.xlsx`);
    const wrksht = wrkbk.getWorksheet('Sheet1');
    const output = { rowNumber: -1, columnNumber: -1 };
    wrksht.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if (cell.value === 'Banana') {
                output.rowNumber = rowNumber;
                output.columnNumber = cellNumber;
            }
        })
    })
    const cell = wrksht.getCell(output.rowNumber, output.columnNumber)
    cell.value = 'REPUBLIC'
    wrkbk.xlsx.writeFile(String.raw`C:\Users\Hp\Downloads\excelDownloadTest.xlsx`);
}

writeExcel();