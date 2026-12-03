import test from 'node:test';
import assert from 'node:assert';
import { PROOFS, PROOF_KINDS, proofById } from '../src/data/proof.js';
import { bookById } from '../src/lib/books.js';

test('every discovery says what, who, where, what it confirms and where the research is', () => {
  const ids = new Set();
  for (const p of PROOFS) {
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
    assert.ok(PROOF_KINDS[p.kind], `${p.id} kind`);
    for (const k of ['title', 'objectDate', 'found', 'by', 'where', 'summary', 'confirms', 'research']) assert.ok(p[k]?.length > 3, `${p.id} ${k}`);
    assert.ok(p.read.length >= 1, `${p.id} read`);
    for (const [book, ch] of p.read) assert.ok(bookById(book) && ch >= 1 && ch <= bookById(book).chapters, `${p.id} ${book} ${ch}`);
  }
  for (const k of Object.keys(PROOF_KINDS)) assert.ok(PROOFS.some((p) => p.kind === k), k);
  assert.ok(PROOFS.length >= 361);
  for (const k of Object.keys(PROOF_KINDS)) assert.ok(PROOFS.filter((p) => p.kind === k).length >= 55, `${k} has about 60`);
  assert.match(proofById('tel-dan').summary, /House of David/);
});
