const fs = require('fs');
const lines = fs.readFileSync('C:/Users/chait/.gemini/antigravity/brain/644b9304-1601-4c3c-8ed7-418a3f60a88e/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (line.includes('"step_index":23,')) {
    const data = JSON.parse(line);
    fs.writeFileSync('scratch/step23_full.txt', data.content);
    console.log("Written step 23 to scratch/step23_full.txt");
    break;
  }
}
