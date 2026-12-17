import fs from 'node:fs/promises';

// JS code
const testData = [
    {
        username: 'standard_user',
        password: 'secret_sauce'
    },
    {
        username: 'invalid_user',
        password: 'secret_sauce'
    }
];

await fs.mkdir('test-data', { recursive: true });

await fs.writeFile(
    'Framework/test-data/generatedLoginData.json',
    JSON.stringify(testData, null, 4),
    'utf-8'
);

console.log('File created');