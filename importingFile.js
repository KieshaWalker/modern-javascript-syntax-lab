import name, { computer, age, job } from './exportingFile.js';

console.log(name, computer, age, job);
// Prints: 'Matt', 'MacBook Pro', 43, 'programmer'

import { describeNoun } from './exportingFile.js';

console.log(describeNoun());

import { pizza } from './exportingFile.js';

console.log(pizza);


import { lang, theme } from './exportingFile.js';

console.log(lang);
console.log(theme);

import { adventurerCatAge } from './exportingFile.js';
console.log(adventurerCatAge);