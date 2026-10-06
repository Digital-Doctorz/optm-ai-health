import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'public', 'llms.txt');
let t = fs.readFileSync(file, 'utf8');

const replacements = {
  'https://optmhealthcare.com/knee-pain-treatment-kolkata':
    'https://optmhealthcare.com/knee-joint-degeneration-therapy-kolkata',
  'https://optmhealthcare.com/knee-pain-treatment-panchkula':
    'https://optmhealthcare.com/knee-joint-degeneration-therapy-panchkula',
  'https://optmhealthcare.com/rheumatoid-arthritis-relief-delhi':
    'https://optmhealthcare.com/treatments',
  'https://optmhealthcare.com/rheumatoid-arthritis-relief-kolkata':
    'https://optmhealthcare.com/treatments',
  'https://optmhealthcare.com/rheumatoid-arthritis-relief-panchkula':
    'https://optmhealthcare.com/treatments',
  'https://optmhealthcare.com/migraine-treatment-delhi':
    'https://optmhealthcare.com/pain-management-delhi',
  'https://optmhealthcare.com/migraine-treatment-kolkata':
    'https://optmhealthcare.com/pain-management-kolkata',
  'https://optmhealthcare.com/migraine-specialist-panchkula':
    'https://optmhealthcare.com/pain-management-panchkula',
  'https://optmhealthcare.com/migraine-specialist-delhi':
    'https://optmhealthcare.com/pain-management-delhi',
  'https://optmhealthcare.com/migraine-specialist-kolkata':
    'https://optmhealthcare.com/pain-management-kolkata',
};

let count = 0;
for (const [from, to] of Object.entries(replacements)) {
  if (t.includes(from)) {
    const n = t.split(from).length - 1;
    t = t.split(from).join(to);
    count += n;
    console.log(`replaced ${n}x ${from} -> ${to}`);
  }
}

fs.writeFileSync(file, t, 'utf8');
console.log('done, total', count);
