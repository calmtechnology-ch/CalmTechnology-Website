#!/usr/bin/env node
/**
 * Validation script for CalmTechnology-Website Markdown articles.
 * Uses Node.js built-in modules only.
 * Usage: node .agents/skills/calmtechnology-publish/scripts/check_article.mjs <file1.md> [file2.md ...]
 */

import fs from 'node:fs';
import path from 'node:path';

const SECRET_PATTERNS = [
  { name: 'Google API key', regex: /AIza[0-9A-Za-z\-_]{20,}/g },
  { name: 'OpenAI API key', regex: /sk-(?:proj-)?[0-9A-Za-z\-_]{20,}/g },
  { name: 'GitHub token', regex: /gh[pousr]_[0-9A-Za-z]{20,}/g },
  { name: 'Private key block', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: 'Inline password assignment', regex: /(?:wifiPassword|password|apiKey|api_key)\s*[:=]\s*["'][^"']{6,}["']/gi },
];

const REQUIRED_FIELDS = ['title', 'description', 'date', 'lang', 'translationId', 'category', 'draft'];

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return null;
  }
  const rawYaml = match[1];
  const body = match[2];
  const fields = {};
  for (const line of rawYaml.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (kv) {
      fields[kv[1]] = kv[2].trim();
    }
  }
  return { fields, body };
}

function checkFile(filePath) {
  const absPath = path.resolve(filePath);
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(absPath)) {
    return { filePath, errors: [`File not found: ${absPath}`], warnings };
  }

  const content = fs.readFileSync(absPath, 'utf8');
  const parsed = parseFrontmatter(content);

  if (!parsed) {
    errors.push('Missing or malformed YAML frontmatter (--- ... ---).');
    return { filePath, errors, warnings };
  }

  const { fields, body } = parsed;

  for (const field of REQUIRED_FIELDS) {
    if (!(field in fields) || fields[field] === '') {
      errors.push(`Missing required frontmatter field: ${field}`);
    }
  }

  if (fields.lang && !['"fr"', "'fr'", 'fr', '"en"', "'en'", 'en'].includes(fields.lang)) {
    errors.push(`Invalid lang value: ${fields.lang} (expected "fr" or "en")`);
  }

  if (fields.draft !== 'true') {
    warnings.push(`draft is set to ${fields.draft ?? 'undefined'} (new prepared articles should start with draft: true).`);
  }

  if (fields.image && fields.image !== 'null' && (!fields.imageAlt || fields.imageAlt === 'null')) {
    warnings.push('image is set but imageAlt is missing or null.');
  }

  // Check for H1 headings in Markdown body (outside fenced code blocks)
  const bodyWithoutCode = body.replace(/```[\s\S]*?```/g, '');
  if (/^#\s+/m.test(bodyWithoutCode)) {
    warnings.push('Body contains a level-1 heading (# ). Use ## and ### instead; H1 is rendered from frontmatter title.');
  }

  // Check for secrets
  for (const { name, regex } of SECRET_PATTERNS) {
    if (regex.test(content)) {
      errors.push(`Potential confidential secret detected: ${name}`);
    }
  }

  // Check local image links referenced in Markdown
  const imgMatches = bodyWithoutCode.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g);
  for (const m of imgMatches) {
    const alt = m[1].trim();
    const src = m[2].trim();
    if (!alt) {
      warnings.push(`Image without alt text: ${src}`);
    }
    if (src.startsWith('/')) {
      const publicPath = path.resolve(process.cwd(), 'public', src.replace(/^\/+/, ''));
      if (!fs.existsSync(publicPath)) {
        errors.push(`Referenced local image not found in public/: ${src}`);
      }
    }
  }

  return { filePath, errors, warnings, translationId: fields.translationId, lang: fields.lang };
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Usage: node .agents/skills/calmtechnology-publish/scripts/check_article.mjs <file.md> [...]');
  process.exit(1);
}

let hasErrors = false;
const results = args.map(checkFile);

for (const res of results) {
  console.log(`\n=== ${res.filePath} ===`);
  if (res.errors.length === 0 && res.warnings.length === 0) {
    console.log('PASS: No issues detected.');
  }
  for (const err of res.errors) {
    hasErrors = true;
    console.log(`ERROR: ${err}`);
  }
  for (const warn of res.warnings) {
    console.log(`WARN:  ${warn}`);
  }
}

if (results.length === 2 && results[0].translationId && results[1].translationId) {
  if (results[0].translationId !== results[1].translationId) {
    hasErrors = true;
    console.log(`\nERROR: translationId mismatch (${results[0].translationId} vs ${results[1].translationId})`);
  } else {
    console.log(`\nOK: Matching translationId (${results[0].translationId})`);
  }
}

process.exit(hasErrors ? 1 : 0);
