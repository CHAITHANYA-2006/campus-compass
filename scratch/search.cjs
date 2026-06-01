const fs = require('fs');
const lines = fs.readFileSync('C:/Users/chait/.gemini/antigravity/brain/644b9304-1601-4c3c-8ed7-418a3f60a88e/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');
const gollapudiLines = lines.filter(l => l.includes('Gollapudi') || l.includes('V-2'));
gollapudiLines.slice(0, 5).forEach(l => console.log(l.substring(0, 500)));
