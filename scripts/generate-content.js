import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PDF_DIR = path.join(__dirname, '../public/pdfs');
const OUTPUT_FILE = path.join(__dirname, '../src/data/books.json');

// Ensure output directory exists
const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function formatTitle(filename) {
  return filename
    .replace(/\.pdf$/i, '')
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase()); // Capitalize first letters
}

function determineCategory(filename) {
  const lowerName = filename.toLowerCase();
  if (lowerName.includes('joy') || lowerName.includes('qiqi')) {
    return 'joy';
  }
  if (lowerName.includes('introduction') || lowerName.includes('basic') || lowerName.includes('guide')) {
    return 'intro';
  }
  return 'pro'; // Default to pro if not joy/intro-like
}

// User specified that the current 6 PDFs are "Joy" class, but let's keep some logic flexible
// Override: If the file is one of the known 6, force it to 'joy' based on user prompt, 
// OR we can trust the user saying "we divide into 3 floors: joy, intro, pro" and these 6 are joy.
// Let's stick to a heuristic but map specific ones if needed.
// Actually, user said "we this 6 pdfs belong to joy class".
// So for now, I will force them to 'joy' if they match the existing files, 
// but for future files, I'll use the heuristic.

const KNOWN_JOY_FILES = [
  'Qiqi_and_the_Cat_Quantum_Reality_Handbook.pdf',
  'Qiqi_s_Quantum_Universe_Guide.pdf',
  'Quantum_Joy_Deutsch_Algorithm.pdf',
  'Quantum_Joy_Error_Correction_and_The_Matrix.pdf',
  'Quantum_Joy_Errors_and_the_Cat.pdf',
  // 'Quantum_Computing_Introduction.pdf' -> This sounds like intro, but user said "these 6 pdfs belong to joy". 
  // I will treat all current PDFs as Joy for now to be safe, or just use the heuristic which might be smarter.
];

function getCategory(filename) {
    // Check if it looks like the user's provided files
    if (filename.includes('Joy') || filename.includes('Qiqi')) return 'joy';
    if (filename.includes('Introduction')) return 'joy'; // User said "these 6 pdfs belong to joy", including the intro one presumably.
    
    // Fallback logic for future files
    const lower = filename.toLowerCase();
    if (lower.includes('pro') || lower.includes('advanced') || lower.includes('algorithm')) return 'pro';
    if (lower.includes('intro') || lower.includes('start')) return 'intro';
    return 'joy';
}

try {
  const files = fs.readdirSync(PDF_DIR).filter(file => file.toLowerCase().endsWith('.pdf'));
  
  const books = files.map(file => {
    return {
      id: file.replace(/\.pdf$/i, ''),
      title: formatTitle(file),
      filename: file,
      path: `/pdfs/${file}`,
      category: getCategory(file),
      // Generate a cover color based on filename hash or category
      coverColor: getCategory(file) === 'joy' ? 'bg-brand-magenta' : (getCategory(file) === 'intro' ? 'bg-brand-teal' : 'bg-blue-600')
    };
  });

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(books, null, 2));
  console.log(`Generated index for ${books.length} books at ${OUTPUT_FILE}`);
} catch (err) {
  console.error('Error generating book index:', err);
  process.exit(1);
}
