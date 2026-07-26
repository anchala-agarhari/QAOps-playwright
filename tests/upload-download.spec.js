const excelJs = require("exceljs");
import { test, expect } from "@playwright/test";

/* /* function to iterrate over each row and column of xls */

async function excelTests() {
  const workbook = new excelJs.Workbook();
  await workbook.xlsx.readFile("/Users/anchalakumari/Downloads/testfile.xlsx");
  const worksheet = workbook.getWorksheet("Sheet1");
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      console.log(colNumber, cell.value);
    });
  });
}

/* function to get coordinate of any text in sheet*/

async function excelTestsCoorsinates() {
  const workbook = new excelJs.Workbook();
  await workbook.xlsx.readFile("/Users/anchalakumari/Downloads/testfile.xlsx");
  const worksheet = workbook.getWorksheet("Sheet1");
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === "Apple") {
        console.log(rowNumber, colNumber);
      }
    });
  });
}
excelTestsCoorsinates().then(() => {
  console.log("done");
});

/* function to change value of cell*/

async function changeCellValue() {
  const workbook = new excelJs.Workbook();
  await workbook.xlsx.readFile("/Users/anchalakumari/Downloads/testfile.xlsx");
  const worksheet = workbook.getWorksheet("Sheet1");
  worksheet.eachRow((row, rowNumber) => {
    const cell = worksheet.getCell(3, 2);
    cell.value = "iphone";
    workbook.xlsx.writeFile("/Users/anchalakumari/Downloads/testfile.xlsx");
  });
}

changeCellValue();

/* function to change value using object*/

async function objectOutput(searchText, replaceText, change, filepath) {
  const workbook = new excelJs.Workbook();
  await workbook.xlsx.readFile(filepath);
  const worksheet = workbook.getWorksheet("Sheet1");
  const output = await readexcel(worksheet, searchText);
  const cell = worksheet.getCell(output.row, output.col + change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filepath);
}

async function readexcel(worksheet, searchText) {
  let output = null;

  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output = {
          row: rowNumber,
          col: colNumber,
        };
      }
    });
  });
  return output;
}

objectOutput(
  "Kivi",
  "fruitsofseasons",
  { rowChange: 0, colChange: 2 },
  "/Users/anchalakumari/Downloads/testfile.xlsx",
);

test("upload download validation", async ({ page }) => {
  const textSearch = "Mango";
  const updateValue = "123";
  await page.goto("https://rahulshettyacademy.com/upload-download-test/");
  const download = page.waitForEvent("download");
  await page.locator("#downloadButton").click();

  await download;
  const filePath = "/Users/anchalakumari/Downloads/testfile.xlsx";
  await objectOutput(
    textSearch,
    updateValue,
    { rowChange: 0, colChange: 2 },
    filePath,
  );
  await page.locator("#fileinput").setInputFiles(filePath);
  const desiredRow = await page
    .getByRole("row")
    .filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(
    updateValue,
  );
});
