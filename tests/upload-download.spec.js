const ExcelJS = require('exceljs');
const { test, expect } = require('@playwright/test')


//====================================================================
async function writeExcelTest(searchText, replaceText, change, filePath) {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = await workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);

    const cell = await worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

//====================================================================
async function readExcel(worksheet, searchText) {
    let output = { row: 1, column: 1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })
    })
    return output;
}

//writeExcelTest("Mango", 999, { rowChange: 1, colChange: 2 }, "/Users/mrinmoy/Documents-Local/Documents/Development/ExcelJSUtil/excelDownloadTest.xlsx");


test.only('Backup Upload Download Excel validation', async ({ page }) => {
    const textSearch = "Mango";
    const updateValue='351';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    console.log("============11==========");
    await page.getByRole('button', { name: 'Download' }).click();
    await downloadPromise;  // Here it will wait till the promise is resolved.
    console.log("============22==========");
    writeExcelTest(textSearch, updateValue, { rowChange: 1, colChange: 2 }, "/Users/mrinmoy/Downloads/download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("/Users/mrinmoy/Downloads/download.xlsx");

    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole("row").filter({ has: textLocator });
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
});


// test('Upload download excel validation',async ({page})=>
//     {
//       const textSearch = 'Mango';
//       const updateValue = '350';
//       await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
//       const downloadPromise = page.waitForEvent('download');
//       await page.getByRole('button',{name:'Download'}).click();
//       await downloadPromise;
//       writeExcelTest(textSearch,updateValue,{rowChange:0,colChange:2},"/Users/mrinmoy/downloads/download.xlsx");
//       await page.locator("#fileinput").click();
//       await page.locator("#fileinput").setInputFiles("/Users/mrinmoy/downloads/download.xlsx");
//       const textlocator = page.getByText(textSearch);
//       const desiredRow = await page.getByRole('row').filter({has :textlocator });
//       await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
//      });










