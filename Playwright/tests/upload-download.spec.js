import { test, expect } from '@playwright/test';
const ExcelJs = require('exceljs');

async function writeExcelTest(searchText, replaceText, change, filePath) {
    const workBook = new ExcelJs.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet('Sheet1');
    const output = readExcel(workSheet, searchText);
    const cell = workSheet.getCell(output.row, output.column + change.columnChange);
    cell.value = replaceText;
    await workBook.xlsx.writeFile(filePath);

}

function readExcel(workSheet, searchText) {
    const output = { row: -1, column: -1 }
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = cellNumber;
            }
        })
    })
    if (output.row === -1) {
        throw new Error(`Could not find "${searchText}" in the worksheet`);
    }
    return output;
}


test.only('Upload Download Test', async ({ page }, testInfo) => {
    const textSearch = 'Mango';
    const updatedValue = '350';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    const filePath = testInfo.outputPath('download.xlsx');
    await download.saveAs(filePath);
    await writeExcelTest(textSearch, updatedValue, { rowChange: 0, columnChange: 2 }, filePath);
    await page.locator('#fileinput').setInputFiles(filePath);
    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({ has: textLocator });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updatedValue);
});