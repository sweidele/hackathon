const fs = require('fs').promises;
const path = require('path');
const puppeteer = require('puppeteer-core');

const EDGE_PATH = String.raw`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`;
const LOGIN_URL = 'https://employeedirectory.axa-ch.intraxa/de/login';
const EMAIL = 'TODO your email'; // TODO: Replace with your actual email

async function login(page) {
    await page.goto(LOGIN_URL, { waitUntil: 'networkidle2' });

    // Wait for the email input to appear
    await page.waitForSelector('#identifierInput', { visible: true, timeout: 10000 });
    await page.type('#identifierInput', EMAIL);

    // Wait for the sign-on button and click
    await page.waitForSelector('#signOnButton', { visible: true, timeout: 10000 });
    await page.click('#signOnButton');

    // Wait for navigation or a specific element that indicates successful login
    await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 20000 });

    // Optionally, check for login errors
    const loginError = await page.$('.error-message-selector'); // Replace with actual selector if available
    if (loginError) {
        throw new Error('Login failed: error message detected');
    }
}

async function extractBase64Image(page) {
    return await page.evaluate(() => {
        const div = document.querySelector('div.photoInnerContainer');
        const img = div ? div.querySelector('img') : null;
        if (img?.src?.startsWith('data:image')) {
            const match = img.src.match(/^data:(image\/\w+);base64,(.+)$/);
            if (match) {
                return { mime: match[1], data: match[2] };
            }
        }
        return null;
    });
}

async function processUsers(inputPath, maxCount) {
    const dataContent = await fs.readFile('./employees.json', 'utf8');
    const data = JSON.parse(dataContent);
    const baseUrl = 'https://employeedirectory.axa-ch.intraxa/de/employeedetail/show/';

    await fs.mkdir('photos', { recursive: true });

    const browser = await puppeteer.launch({
        executablePath: EDGE_PATH,
        headless: true
    });

    const page = await browser.newPage();

    // Login first
    await login(page);

    for (let i = 0; i < Math.min(maxCount, data.length); i++) {
        const user = data[i];
        const userId = user.UserID;
        const url = `${baseUrl}${userId}`;
        try {
            await page.goto(url, { waitUntil: 'networkidle2' });
            //await page.screenshot({ path: `photos/${userId}_debug.png` });

            const divHtml = await page.evaluate(() => {
                const div = document.querySelector('div.photoInnerContainer');
                return div ? div.outerHTML : 'DIV NOT FOUND';
            });
            console.log(`UserID: ${userId} photoInnerContainer HTML:`, divHtml);

            const imgSrc = await page.evaluate(() => {
                const div = document.querySelector('div.photoInnerContainer');
                const img = div ? div.querySelector('img') : null;
                return img ? img.src : 'IMG NOT FOUND';
            });
            console.log(`UserID: ${userId} img src:`, imgSrc);

            const imageInfo = await extractBase64Image(page);
            if (imageInfo) {
                const ext = imageInfo.mime.split('/')[1];
                const filePath = path.join('photos', `${userId}.${ext}`);
                await fs.writeFile(filePath, imageInfo.data, 'base64');
                console.log(`Downloaded photo for UserID: ${userId} -> ${filePath}`);
            } else {
                console.log(`No photo found for UserID: ${userId}`);
            }
        } catch (error) {
            console.error(`Error processing UserID ${userId}: ${error.message}`);
        }
    }

    await browser.close();
    console.log('Photo download complete.');
}

const inputFilePath = 'input.json';
const maxUsersToProcess = 10;

processUsers(inputFilePath, maxUsersToProcess).catch(console.error);
