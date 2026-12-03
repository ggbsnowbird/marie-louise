import test from 'node:test';
import assert from 'node:assert/strict';
import { validateStay, stayNights, parisToday, staySummary } from '../src/stay.ts';
const valid = { arrival: '2027-07-10', departure: '2027-07-17', guests: '6' };
test('valid future stay and seven nights', () => {
  assert.equal(validateStay(valid, '2026-12-03'), null);
  assert.equal(stayNights(valid.arrival, valid.departure), 7);
  assert.match(staySummary(valid), /10 juillet 2027/);
  assert.match(staySummary(valid), /ne constitue pas une réservation/);
});
test('missing, impossible, past and reversed dates are rejected', () => {
  for (const change of [{arrival:''},{departure:'2027-02-30'},{arrival:'2026-12-01'},{departure:'2027-07-10'},{departure:'2027-07-09'},{guests:'0'},{guests:'<script>'}]) {
    assert.ok(validateStay({...valid,...change}, '2026-12-03'));
  }
});
test('night counts remain correct through daylight saving changes', () => {
  assert.equal(stayNights('2027-03-27','2027-03-29'), 2);
  assert.equal(stayNights('2027-10-30','2027-11-01'), 2);
});
test('today is the Paris day even near midnight UTC', () => {
  assert.equal(parisToday(new Date('2026-12-03T23:30:00Z')), '2026-12-04');
});
test('large groups never imply confirmed capacity', () => {
  assert.match(staySummary({...valid,guests:'plus'}), /capacité à confirmer/);
});
