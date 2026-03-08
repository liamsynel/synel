import fs from 'fs';
import translate from 'translate-google';
import path from 'path';

const extractedPath = path.join(process.cwd(), 'synel-website', 'extracted.json');
const data = JSON.parse(fs.readFileSync(extractedPath, 'utf-8'));

const viKeys = Object.keys(data.vi).filter(k => data.vi[k] === data.en[k]);
const batchSize = 50; // Translate in batches to avoid rate limits

async function run() {
  if (viKeys.length === 0) {
    console.log('Nothing to translate.');
    return;
  }
  for (let i = 0; i < viKeys.length; i += batchSize) {
    const batchKeys = viKeys.slice(i, i + batchSize);
    const batchTexts = batchKeys.map(k => data.vi[k]);
    
    try {
      console.log(`Translating batch ${i / batchSize + 1}...`);
      const translatedTexts = await translate(batchTexts, { from: 'vi', to: 'en' });
      
      for (let j = 0; j < batchKeys.length; j++) {
        data.en[batchKeys[j]] = translatedTexts[j];
      }
    } catch (err) {
      console.error(`Error translating batch ${i / batchSize + 1}:`, err);
    }
    
    // Wait a bit
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  fs.writeFileSync(extractedPath, JSON.stringify(data, null, 2));
  console.log('Translation complete.');
}

run();
