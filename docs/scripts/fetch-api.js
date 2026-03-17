#!/usr/bin/env node
/**
 * PlayCanvas API Documentation Fetcher
 * Fetches API pages from https://api.playcanvas.com/engine/ and converts to markdown.
 *
 * Usage:
 *   node docs/scripts/fetch-api.js --index           # Build index.md, class-list.json, category files
 *   node docs/scripts/fetch-api.js --tier1           # Fetch ~40 priority classes
 *   node docs/scripts/fetch-api.js --class Vec3      # Fetch a single class on demand
 *   node docs/scripts/fetch-api.js --category math   # Fetch all classes in a category
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const BASE_URL = 'https://api.playcanvas.com/engine';
const DOCS_DIR = path.join(__dirname, '..', 'api');
const CLASSES_DIR = path.join(DOCS_DIR, 'classes');
const CATEGORIES_DIR = path.join(DOCS_DIR, 'categories');
const CLASS_LIST_FILE = path.join(__dirname, 'class-list.json');
const REQUEST_DELAY_MS = 350;

const TIER1_CLASSES = [
  // Core / Application
  'Application', 'AppBase', 'Entity', 'GraphNode', 'Scene',
  // Script
  'Script', 'ScriptComponent', 'ScriptRegistry',
  // Components
  'CameraComponent', 'LightComponent', 'RenderComponent',
  'CollisionComponent', 'RigidBodyComponent', 'AnimComponent',
  'SoundComponent', 'ElementComponent', 'ButtonComponent',
  // Graphics
  'Texture', 'Material', 'StandardMaterial', 'Mesh', 'MeshInstance',
  'GraphicsDevice', 'Shader', 'RenderTarget',
  // Math
  'Vec2', 'Vec3', 'Vec4', 'Quat', 'Mat4', 'Color',
  'BoundingBox', 'BoundingSphere', 'Ray', 'Plane',
  // Assets
  'Asset', 'AssetRegistry',
  // Input
  'Keyboard', 'Mouse', 'TouchDevice', 'GamePads',
  // XR
  'XrManager',
  // Other
  'Http', 'I18n',
];

// ---------------------------------------------------------------------------
// Utility: HTTP GET
// ---------------------------------------------------------------------------

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchUrl(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        res.resume();
        return;
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', chunk => (data += chunk));
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ---------------------------------------------------------------------------
// HTML → Markdown converter (regex-based, no DOM needed)
// ---------------------------------------------------------------------------

function htmlToMarkdown(html) {
  let text = html;

  // Remove <script> blocks
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');
  // Remove <style> blocks
  text = text.replace(/<style[\s\S]*?<\/style>/gi, '');

  // Extract only the main content area - try common TypeDoc selectors
  const mainMatch = text.match(/<div[^>]*class="[^"]*col-content[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/i)
    || text.match(/<div[^>]*class="[^"]*tsd-page-toolbar[^"]*"[^>]*>[\s\S]*?<\/div>([\s\S]*)/i)
    || text.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
    || text.match(/<article[^>]*>([\s\S]*?)<\/article>/i)
    || text.match(/<div[^>]*id="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);

  if (mainMatch) {
    text = mainMatch[1];
  }

  // Remove nav/sidebar
  text = text.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  text = text.replace(/<aside[\s\S]*?<\/aside>/gi, '');
  text = text.replace(/<header[\s\S]*?<\/header>/gi, '');
  text = text.replace(/<footer[\s\S]*?<\/footer>/gi, '');

  // Convert headings
  text = text.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, c) => `\n# ${stripTags(c).trim()}\n`);
  text = text.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, c) => `\n## ${stripTags(c).trim()}\n`);
  text = text.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, c) => `\n### ${stripTags(c).trim()}\n`);
  text = text.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, c) => `\n#### ${stripTags(c).trim()}\n`);
  text = text.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, (_, c) => `\n##### ${stripTags(c).trim()}\n`);

  // Convert code blocks
  text = text.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_, c) => {
    const code = c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return `\n\`\`\`\n${stripTags(code)}\n\`\`\`\n`;
  });

  // Inline code
  text = text.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, c) => {
    const code = c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    return '`' + stripTags(code).trim() + '`';
  });

  // Bold / italic
  text = text.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, (_, c) => `**${stripTags(c).trim()}**`);
  text = text.replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, (_, c) => `**${stripTags(c).trim()}**`);
  text = text.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, (_, c) => `_${stripTags(c).trim()}_`);
  text = text.replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, (_, c) => `_${stripTags(c).trim()}_`);

  // Links - keep text, strip href
  text = text.replace(/<a[^>]*>([\s\S]*?)<\/a>/gi, (_, c) => stripTags(c).trim());

  // Lists
  text = text.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, c) => c + '\n');
  text = text.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, c) => c + '\n');
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, c) => `- ${stripTags(c).trim()}\n`);

  // Paragraphs and line breaks
  text = text.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, c) => `\n${stripTags(c).trim()}\n`);
  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<hr\s*\/?>/gi, '\n---\n');

  // Tables (basic)
  text = text.replace(/<th[^>]*>([\s\S]*?)<\/th>/gi, (_, c) => `| ${stripTags(c).trim()} `);
  text = text.replace(/<td[^>]*>([\s\S]*?)<\/td>/gi, (_, c) => `| ${stripTags(c).trim()} `);
  text = text.replace(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, (_, c) => `${c}|\n`);

  // Strip remaining HTML tags
  text = stripTags(text);

  // Decode HTML entities
  text = text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/&#x27;/g, "'").replace(/&#x2F;/g, '/');

  // Normalize whitespace: collapse 3+ blank lines to 2
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, '');
}

// ---------------------------------------------------------------------------
// Ensure directories exist
// ---------------------------------------------------------------------------

function ensureDirs() {
  [DOCS_DIR, CLASSES_DIR, CATEGORIES_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });
}

// ---------------------------------------------------------------------------
// Load / save class-list.json
// ---------------------------------------------------------------------------

function loadClassList() {
  if (fs.existsSync(CLASS_LIST_FILE)) {
    return JSON.parse(fs.readFileSync(CLASS_LIST_FILE, 'utf8'));
  }
  return [];
}

function saveClassList(list) {
  fs.writeFileSync(CLASS_LIST_FILE, JSON.stringify(list, null, 2));
}

// ---------------------------------------------------------------------------
// Parse the index page to extract all classes by category
// ---------------------------------------------------------------------------

function parseIndexPage(html) {
  const categories = {};

  // TypeDoc generates a navigation list. Each group has a heading + list of links.
  // Pattern: look for <li> elements inside the navigation that have class links
  // We try to extract category sections

  // Try to find the sidebar/navigation section with all classes
  // TypeDoc uses <details> or <section> or <ul> for categories

  // Strategy: find all anchor tags pointing to classes/interfaces/etc.
  // href pattern: "classes/ClassName.html" or "interfaces/Name.html" or "types/Name.html"

  const itemRegex = /<a[^>]+href="((?:classes|interfaces|types|functions|variables|enumerations)\/([^"]+)\.html)"[^>]*>([\s\S]*?)<\/a>/gi;

  // Also try to capture category context - look for <summary> or heading before the items
  // We'll do a simpler approach: extract all items and use the path type as category hint

  // First, try to identify category sections by looking at the structure
  // TypeDoc v0.25+ uses <details class="tsd-accordion"> with <summary> for category names

  const allItems = [];

  // Extract category sections
  const sectionRegex = /<section[^>]*class="[^"]*tsd-index-section[^"]*"[^>]*>([\s\S]*?)(?=<section[^>]*class="[^"]*tsd-index-section|$)/gi;
  let sectionMatch;
  let foundSections = false;

  while ((sectionMatch = sectionRegex.exec(html)) !== null) {
    foundSections = true;
    const sectionHtml = sectionMatch[1];
    const headingMatch = sectionHtml.match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/i);
    const categoryName = headingMatch ? stripTags(headingMatch[1]).trim() : 'Other';

    let itemMatch;
    const itemRe = /<a[^>]+href="([^"]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi;
    while ((itemMatch = itemRe.exec(sectionHtml)) !== null) {
      const href = itemMatch[1];
      const name = stripTags(itemMatch[2]).trim();
      if (name && href && !href.includes('#')) {
        if (!categories[categoryName]) categories[categoryName] = [];
        categories[categoryName].push({ name, href: `${BASE_URL}/${href}`, fetched: false });
        allItems.push({ name, category: categoryName, url: `${BASE_URL}/${href}`, fetched: false });
      }
    }
  }

  // Fallback: if no sections found, just grab all class/interface links
  if (!foundSections || allItems.length === 0) {
    let m;
    while ((m = itemRegex.exec(html)) !== null) {
      const href = m[1];
      const name = stripTags(m[3]).trim();
      const type = href.split('/')[0];
      const cat = type.charAt(0).toUpperCase() + type.slice(1);
      if (name && !name.includes('\n')) {
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push({ name, href: `${BASE_URL}/${href}`, fetched: false });
        allItems.push({ name, category: cat, url: `${BASE_URL}/${href}`, fetched: false });
      }
    }
  }

  return { categories, allItems };
}

// ---------------------------------------------------------------------------
// Build index.md and category files from parsed data
// ---------------------------------------------------------------------------

function buildIndexFiles(categories, classList) {
  // Mark fetched classes
  const fetchedNames = new Set(classList.filter(c => c.fetched).map(c => c.name));

  let indexMd = `# PlayCanvas Engine API Index\n\nSource: ${BASE_URL}/\n\nClasses marked **[fetched]** have full local documentation in \`docs/api/classes/\`.\n\nTo fetch a missing class: \`node docs/scripts/fetch-api.js --class ClassName\`\n\n`;

  for (const [catName, items] of Object.entries(categories)) {
    indexMd += `## ${catName}\n\n`;
    let catMd = `# PlayCanvas API - ${catName}\n\nSource: ${BASE_URL}/\n\n`;

    const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
    for (const item of sorted) {
      const fetched = fetchedNames.has(item.name) ? ' **[fetched]**' : '';
      indexMd += `- **${item.name}**${fetched}\n`;
      catMd += `- **${item.name}**${fetched} — ${item.href}\n`;
    }
    indexMd += '\n';

    // Write category file
    const catSlug = catName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    fs.writeFileSync(path.join(CATEGORIES_DIR, `${catSlug}.md`), catMd);
    console.log(`  Written: categories/${catSlug}.md (${sorted.length} items)`);
  }

  fs.writeFileSync(path.join(DOCS_DIR, 'index.md'), indexMd);
  console.log(`  Written: index.md`);
}

// ---------------------------------------------------------------------------
// Fetch and save a single class
// ---------------------------------------------------------------------------

async function fetchClass(className, classList) {
  const url = `${BASE_URL}/classes/${className}.html`;
  console.log(`  Fetching ${className}...`);

  try {
    const html = await fetchUrl(url);
    const md = htmlToMarkdown(html);
    const outPath = path.join(CLASSES_DIR, `${className}.md`);
    fs.writeFileSync(outPath, `# ${className}\n\nSource: ${url}\n\n${md}`);
    console.log(`  ✓ ${className} (${Math.round(md.length / 1024)}KB)`);

    // Update class list
    const entry = classList.find(c => c.name === className);
    if (entry) {
      entry.fetched = true;
    } else {
      classList.push({ name: className, category: 'Unknown', url, fetched: true });
    }
    return true;
  } catch (err) {
    console.error(`  ✗ ${className}: ${err.message}`);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

async function cmdIndex() {
  console.log('Building index from main page...');
  ensureDirs();

  const html = await fetchUrl(`${BASE_URL}/`);
  const { categories, allItems } = parseIndexPage(html);

  console.log(`Found ${allItems.length} items across ${Object.keys(categories).length} categories`);

  let classList = loadClassList();

  // Merge: keep existing fetched status
  const existingMap = new Map(classList.map(c => [c.name, c]));
  const newList = allItems.map(item => {
    const existing = existingMap.get(item.name);
    return existing ? { ...item, fetched: existing.fetched } : item;
  });

  // Add any existing fetched items not in the new list
  for (const existing of classList) {
    if (!newList.find(n => n.name === existing.name) && existing.fetched) {
      newList.push(existing);
    }
  }

  saveClassList(newList);
  console.log(`Saved class-list.json (${newList.length} entries)`);

  buildIndexFiles(categories, newList);
  console.log('Done.');
}

async function cmdTier1() {
  console.log(`Fetching ${TIER1_CLASSES.length} Tier 1 classes...`);
  ensureDirs();

  const classList = loadClassList();
  let ok = 0, fail = 0;

  for (const className of TIER1_CLASSES) {
    const success = await fetchClass(className, classList);
    if (success) ok++; else fail++;
    await sleep(REQUEST_DELAY_MS);
  }

  saveClassList(classList);

  // Rebuild index to update [fetched] annotations
  if (fs.existsSync(path.join(DOCS_DIR, 'index.md'))) {
    const { categories } = parseCategories(classList);
    buildIndexFiles(categories, classList);
  }

  console.log(`\nDone. ${ok} succeeded, ${fail} failed.`);
}

async function cmdClass(className) {
  ensureDirs();
  const classList = loadClassList();
  await fetchClass(className, classList);
  saveClassList(classList);
}

async function cmdCategory(catName) {
  ensureDirs();
  const classList = loadClassList();

  const catLower = catName.toLowerCase();
  const items = classList.filter(c => c.category.toLowerCase() === catLower);

  if (items.length === 0) {
    console.error(`No classes found for category "${catName}". Run --index first.`);
    process.exit(1);
  }

  console.log(`Fetching ${items.length} classes in category "${catName}"...`);
  let ok = 0, fail = 0;

  for (const item of items) {
    const success = await fetchClass(item.name, classList);
    if (success) ok++; else fail++;
    await sleep(REQUEST_DELAY_MS);
  }

  saveClassList(classList);
  console.log(`\nDone. ${ok} succeeded, ${fail} failed.`);
}

// Helper to reconstruct categories from classList
function parseCategories(classList) {
  const categories = {};
  for (const item of classList) {
    const cat = item.category || 'Other';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push({ name: item.name, href: item.url });
  }
  return { categories };
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--index')) {
    await cmdIndex();
  } else if (args.includes('--tier1')) {
    await cmdTier1();
  } else if (args.includes('--class')) {
    const idx = args.indexOf('--class');
    const className = args[idx + 1];
    if (!className) { console.error('Usage: --class <ClassName>'); process.exit(1); }
    await cmdClass(className);
  } else if (args.includes('--category')) {
    const idx = args.indexOf('--category');
    const catName = args[idx + 1];
    if (!catName) { console.error('Usage: --category <CategoryName>'); process.exit(1); }
    await cmdCategory(catName);
  } else {
    console.log(`PlayCanvas API Fetcher

Usage:
  node docs/scripts/fetch-api.js --index           Build index.md + class-list.json + category files
  node docs/scripts/fetch-api.js --tier1           Fetch ~40 core classes
  node docs/scripts/fetch-api.js --class Vec3      Fetch a single class
  node docs/scripts/fetch-api.js --category math   Fetch all classes in a category

Run --index first, then --tier1.`);
  }
}

main().catch(err => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
