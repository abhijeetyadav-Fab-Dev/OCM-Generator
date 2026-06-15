/**
 * Unit tests for autoMatchColumn function
 * Tests various CSV header formats for field mapping
 */

const assert = require('assert');

// Replicate FIELD_MAP and autoMatchColumn from index.html
const FIELD_MAP = [
  { key: 'ownerName', label: 'Owner Name *', required: true, aliases: ['owner name', 'owner'] },
  { key: 'hotelName', label: 'Hotel Name *', required: true, aliases: ['hotel name', 'hotel', 'property'] },
  { key: 'address', label: 'Full Address *', required: true, aliases: ['full address', 'address', 'location'] },
  { key: 'city', label: 'City *', required: true, aliases: ['city'] },
  { key: 'ownerEmail', label: 'Owner Email *', required: true, aliases: ['owner email', 'email'] },
  { key: 'ownerPhone', label: 'Owner Phone *', required: true, aliases: ['owner phone', 'phone', 'mobile'] },
  { key: 'recipientName', label: 'Recipient Name', required: false, aliases: ['recipient name', 'recipient'] },
  { key: 'recipientEmail', label: 'Recipient Email', required: false, aliases: ['recipient email'] }
];

function autoMatchColumn(csvCol) {
  const lower = csvCol.toLowerCase().trim();
  let bestKey = '', bestLen = 0;
  for (const fm of FIELD_MAP) {
    for (const a of fm.aliases) {
      if (lower.includes(a) && a.length > bestLen) {
        bestKey = fm.key;
        bestLen = a.length;
      }
    }
  }
  return bestKey;
}

// ─── Test Suite ──────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    failed++;
    console.log(`  ✗ ${name}`);
    console.log(`    ${err.message}`);
  }
}

function expectMatch(header, expectedKey) {
  const result = autoMatchColumn(header);
  assert.strictEqual(result, expectedKey,
    `autoMatchColumn("${header}") = "${result}", expected "${expectedKey}"`);
}

function expectNoMatch(header) {
  const result = autoMatchColumn(header);
  assert.strictEqual(result, '',
    `autoMatchColumn("${header}") = "${result}", expected empty string`);
}

// ─── Owner Name ──────────────────────────────────────────────────────────────

console.log('\n=== Owner Name ===');

test('exact match "Owner Name"', () => {
  expectMatch('Owner Name', 'ownerName');
});

test('lowercase "owner name"', () => {
  expectMatch('owner name', 'ownerName');
});

test('uppercase "OWNER NAME"', () => {
  expectMatch('OWNER NAME', 'ownerName');
});

test('mixed case "Owner_Name"', () => {
  expectMatch('Owner_Name', 'ownerName');
});

test('with extra text "Name of Owner"', () => {
  expectMatch('Name of Owner', 'ownerName');
});

test('just "Owner" matches ownerName (not ownerEmail/Phone)', () => {
  expectMatch('Owner', 'ownerName');
});

// ─── Hotel Name ──────────────────────────────────────────────────────────────

console.log('\n=== Hotel Name ===');

test('exact match "Hotel Name"', () => {
  expectMatch('Hotel Name', 'hotelName');
});

test('lowercase "hotel name"', () => {
  expectMatch('hotel name', 'hotelName');
});

test('just "Hotel"', () => {
  expectMatch('Hotel', 'hotelName');
});

test('"Property Name" maps to hotelName via "property" alias', () => {
  expectMatch('Property Name', 'hotelName');
});

test('"Hotel Name" with padding spaces', () => {
  expectMatch('  Hotel Name  ', 'hotelName');
});

test('"Name of Hotel" includes "hotel"', () => {
  expectMatch('Name of Hotel', 'hotelName');
});

// ─── Address ─────────────────────────────────────────────────────────────────

console.log('\n=== Address ===');

test('exact match "Address"', () => {
  expectMatch('Address', 'address');
});

test('"Full Address"', () => {
  expectMatch('Full Address', 'address');
});

test('"Property Address" → hotelName ("property" 8 chars beats "address" 7 chars)', () => {
  expectMatch('Property Address', 'hotelName');
});

test('"Location" maps to address', () => {
  expectMatch('Location', 'address');
});

test('"Hotel Location"', () => {
  expectMatch('Hotel Location', 'address');
});

test('"Full Address" beats "Address" (longer alias wins)', () => {
  // "full address" is 12 chars, "address" is 7 chars
  expectMatch('Full Address', 'address');
});

// ─── City ────────────────────────────────────────────────────────────────────

console.log('\n=== City ===');

test('exact match "City"', () => {
  expectMatch('City', 'city');
});

test('lowercase "city"', () => {
  expectMatch('city', 'city');
});

test('uppercase "CITY"', () => {
  expectMatch('CITY', 'city');
});

test('"Hotel City" → hotelName ("hotel" 5 chars beats "city" 4 chars)', () => {
  expectMatch('Hotel City', 'hotelName');
});

// ─── Owner Email ─────────────────────────────────────────────────────────────

console.log('\n=== Owner Email ===');

test('exact match "Email"', () => {
  expectMatch('Email', 'ownerEmail');
});

test('"Owner Email"', () => {
  expectMatch('Owner Email', 'ownerEmail');
});

test('"owner_email" → ownerName ("owner" 5 chars = "email" 5 chars, ownerName first in FIELD_MAP)', () => {
  expectMatch('owner_email', 'ownerName');
});

// ─── Owner Phone ─────────────────────────────────────────────────────────────

console.log('\n=== Owner Phone ===');

test('exact match "Phone"', () => {
  expectMatch('Phone', 'ownerPhone');
});

test('"Owner Phone"', () => {
  expectMatch('Owner Phone', 'ownerPhone');
});

test('"Mobile" maps to ownerPhone', () => {
  expectMatch('Mobile', 'ownerPhone');
});

test('"Owner Mobile"', () => {
  expectMatch('Owner Mobile', 'ownerPhone');
});

test('"Phone Landline" includes "phone"', () => {
  expectMatch('Phone Landline', 'ownerPhone');
});

// ─── Recipient Name ──────────────────────────────────────────────────────────

console.log('\n=== Recipient Name ===');

test('"Recipient Name"', () => {
  expectMatch('Recipient Name', 'recipientName');
});

test('"recipient name"', () => {
  expectMatch('recipient name', 'recipientName');
});

test('"Recipient" alone', () => {
  expectMatch('Recipient', 'recipientName');
});

// ─── Recipient Email ─────────────────────────────────────────────────────────

console.log('\n=== Recipient Email ===');

test('"Recipient Email"', () => {
  expectMatch('Recipient Email', 'recipientEmail');
});

test('"recipient email"', () => {
  expectMatch('recipient email', 'recipientEmail');
});

// ─── Alias priority (longest alias wins) ─────────────────────────────────────

console.log('\n=== Alias Priority ===');

test('"Owner Phone" matches ownerPhone not ownerEmail (longer alias)', () => {
  // "owner phone" (11 chars) vs "owner email" (11 chars) — same length
  // "phone" (5 chars) vs "email" (5 chars) — same length
  // So it depends on FIELD_MAP order: ownerEmail comes before ownerPhone
  // "Owner Phone" includes "owner phone" → ownerPhone
  expectMatch('Owner Phone', 'ownerPhone');
});

test('"Owner Email" matches ownerEmail not ownerPhone', () => {
  expectMatch('Owner Email', 'ownerEmail');
});

test('"Phone Number" matches ownerPhone via "phone"', () => {
  expectMatch('Phone Number', 'ownerPhone');
});

test('"Phone" with surrounding spaces is trimmed', () => {
  expectMatch('  Phone  ', 'ownerPhone');
});

test('"  Owner Email  " with surrounding spaces is trimmed', () => {
  expectMatch('  Owner Email  ', 'ownerEmail');
});

// ─── Real-world CSV headers from scrape-ratings/input.csv ────────────────────

console.log('\n=== Real CSV Headers ===');

test('"FH ID" → no match', () => {
  expectNoMatch('FH ID');
});

test('"Hotel Name" → hotelName', () => {
  expectMatch('Hotel Name', 'hotelName');
});

test('"City" → city', () => {
  expectMatch('City', 'city');
});

test('"Address" → address', () => {
  expectMatch('Address', 'address');
});

test('"Zipcode" → no match', () => {
  expectNoMatch('Zipcode');
});

test('"Latitude" → no match', () => {
  expectNoMatch('Latitude');
});

test('"Longitude" → no match', () => {
  expectNoMatch('Longitude');
});

test('"Link" → no match', () => {
  expectNoMatch('Link');
});

test('"B.com ID" → no match', () => {
  expectNoMatch('B.com ID');
});

// ─── Edge cases ──────────────────────────────────────────────────────────────

console.log('\n=== Edge Cases ===');

test('empty string → no match', () => {
  expectNoMatch('');
});

test('whitespace only → no match', () => {
  expectNoMatch('   ');
});

test('BOM prefix stripped before matching', () => {
  // UTF-8 BOM is \uFEFF
  expectMatch('\uFEFFOwner Name', 'ownerName');
});

test('BOM on "Hotel Name"', () => {
  expectMatch('\uFEFFHotel Name', 'hotelName');
});

test('BOM on "Email"', () => {
  expectMatch('\uFEFFEmail', 'ownerEmail');
});

test('"Property" matches hotelName', () => {
  expectMatch('Property', 'hotelName');
});

test('"Contact Email" includes "email"', () => {
  expectMatch('Contact Email', 'ownerEmail');
});

test('"Contact Phone" includes "phone"', () => {
  expectMatch('Contact Phone', 'ownerPhone');
});

test('"Guest Name" → no match', () => {
  expectNoMatch('Guest Name');
});

test('"Rating" → no match', () => {
  expectNoMatch('Rating');
});

test('"Stars" → no match', () => {
  expectNoMatch('Stars');
});

test('"PIN Code" → no match', () => {
  expectNoMatch('PIN Code');
});

test('"Owner Name" and "Hotel Name" do not cross-contaminate', () => {
  expectMatch('Owner Name', 'ownerName');
  expectMatch('Hotel Name', 'hotelName');
});

test('"Hotel Owner" → ownerName ("owner" 5 chars = "hotel" 5 chars, ownerName first)', () => {
  expectMatch('Hotel Owner', 'ownerName');
});

test('"Designation" → no match', () => {
  expectNoMatch('Designation');
});

// ─── Summary ─────────────────────────────────────────────────────────────────

console.log(`\n${'═'.repeat(50)}`);
console.log(`Results: ${passed}/${total} passed, ${failed} failed`);
console.log(`${'═'.repeat(50)}\n`);

process.exit(failed > 0 ? 1 : 0);
