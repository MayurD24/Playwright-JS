import xlsx from "xlsx";

const workbook = xlsx.readFile('Framework/test-data/loginData.xlsx');

const sheet = workbook.Sheets["LoginData"];

// Convert Excel to json
const testData = xlsx.utils.sheet_to_json(sheet);

for(const [index,data] of testData.entries()){

    console.log('------------ User Number:', index + 1, ' ------------');
    console.log(data.username);
    console.log(data.password);
    console.log(data.expected);
}