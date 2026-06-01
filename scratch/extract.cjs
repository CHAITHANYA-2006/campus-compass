const fs = require('fs');
const readline = require('readline');

async function processLineByLine() {
  const fileStream = fs.createReadStream('C:\\Users\\chait\\.gemini\\antigravity\\brain\\644b9304-1601-4c3c-8ed7-418a3f60a88e\\.system_generated\\logs\\transcript.jsonl');

  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (line.includes('"step_index":23,')) {
      const parsed = JSON.parse(line);
      fs.writeFileSync('scratch/original_transport.txt', parsed.content);
      console.log('done');
      break;
    }
  }
}

processLineByLine();
