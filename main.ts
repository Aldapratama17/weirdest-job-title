import { writeFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const outputPath = '/output/entry.txt';
const line = 'VP of Reminding the Model It Already Did That';

if (line.length > 60) {
  console.error(`Line exceeds 60 characters: ${line.length}`);
  process.exit(1);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, 'utf-8');
