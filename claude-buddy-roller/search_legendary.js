const crypto = require('crypto');

const RARITY_WEIGHTS = { common: 60, uncommon: 25, rare: 10, epic: 4, legendary: 1 };
const SPECIES = ['duck', 'goose', 'blob', 'cat', 'dragon', 'octopus', 'owl', 'penguin', 'turtle', 'snail', 'ghost', 'axolotl', 'capybara', 'cactus', 'robot', 'rabbit', 'mushroom', 'chonk'];
const EYES = ['·', '✦', '×', '◉', '@', '°'];
const HATS = ['none', 'crown', 'tophat', 'propeller', 'halo', 'wizard', 'beanie', 'tinyduck'];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fnv1a_32(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function rollRarity(rng) {
  const r = rng() * 100;
  let cumulative = 0;
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    cumulative += weight;
    if (r < cumulative) return rarity;
  }
  return 'common';
}

function rollStats(rng, rarity) {
  const floors = { common: 5, uncommon: 15, rare: 25, epic: 35, legendary: 50 };
  const floor = floors[rarity];
  const stats = ['DEBUGGING', 'PATIENCE', 'CHAOS', 'WISDOM', 'SNARK'];
  const peak = pick(rng, stats);
  const remaining = stats.filter(s => s !== peak);
  const dump = pick(rng, remaining);
  
  const result = {};
  for (const stat of stats) {
    if (stat === peak) {
      result[stat] = Math.min(100, floor + 50 + Math.floor(rng() * 30));
    } else if (stat === dump) {
      result[stat] = Math.max(1, floor - 10 + Math.floor(rng() * 15));
    } else {
      result[stat] = floor + Math.floor(rng() * 40);
    }
  }
  return result;
}

function rollBuddy(userId) {
  const seedStr = userId + 'friend-2026-401';
  const seed = fnv1a_32(seedStr);
  const rng = mulberry32(seed);
  
  const rarity = rollRarity(rng);
  const species = pick(rng, SPECIES);
  const eye = pick(rng, EYES);
  const hat = rarity === 'common' ? 'none' : pick(rng, HATS);
  const shiny = rng() < 0.01;
  const stats = rollStats(rng, rarity);
  
  return { rarity, species, eye, hat, shiny, stats };
}

console.log('Searching for LEGENDARY + SHINY + CAPYBARA...');
console.log('='.repeat(60));

let found = false;
let attempts = 0;
const maxAttempts = 1000000;

while (attempts < maxAttempts && !found) {
  const userId = crypto.randomBytes(32).toString('hex');
  const buddy = rollBuddy(userId);
  attempts++;
  
  if (attempts % 50000 === 0) {
    console.log(`[${attempts.toLocaleString()}] ${buddy.rarity.toUpperCase()} ${buddy.shiny ? 'SHINY' : ''} ${buddy.species}`);
  }
  
  if (buddy.rarity === 'legendary' && buddy.shiny && buddy.species === 'capybara') {
    found = true;
    console.log('\n' + '='.repeat(60));
    console.log('FOUND! LEGENDARY SHINY CAPYBARA!');
    console.log('='.repeat(60));
    console.log('userID:', userId);
    console.log('Rarity:', buddy.rarity.toUpperCase());
    console.log('Species:', buddy.species);
    console.log('Eye:', buddy.eye);
    console.log('Hat:', buddy.hat);
    console.log('Shiny:', buddy.shiny);
    console.log('Stats:', buddy.stats);
    console.log('Attempts:', attempts.toLocaleString());
    
    const fs = require('fs');
    fs.writeFileSync('found_buddy_js.txt', `userID: ${userId}\nRarity: ${buddy.rarity}\nSpecies: ${buddy.species}\nShiny: ${buddy.shiny}\n`);
    console.log('\nSaved to found_buddy_js.txt');
  }
}

if (!found) {
  console.log(`\nNot found after ${attempts.toLocaleString()} attempts`);
}
