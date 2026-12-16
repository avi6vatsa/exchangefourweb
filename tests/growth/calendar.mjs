import test from 'node:test';
import assert from 'node:assert/strict';
import { render } from '../../src/app/growth-plan/render.mjs';

test('Growth Plan calendar is optional and restricted to a dedicated booking link', () => {
  const link = 'https://api.leadconnectorhq.com/widget/booking/test-calendar';
  const html = render(link);
  assert.ok(html.includes('href="' + link + '"'));
  assert.match(html, /Book my consultation/);
  assert.doesNotMatch(html, /arrange payment and your consultation/);
  for (const value of ['', 'http://api.leadconnectorhq.com/widget/booking/test', 'https://example.com/widget/booking/test', link + '"><script>']) {
    assert.doesNotMatch(render(value), /Book my consultation/);
    assert.match(render(value), /Email Avi for the booking link/);
  }
});

test('The brief and booking page explain when Stripe collects the full price', () => {
  const link = 'https://api.leadconnectorhq.com/widget/bookings/exchangefour-growth-plan';
  for (const html of [render(), render(link)]) {
    assert.match(html, /pay \$497 once when you book/i);
    assert.doesNotMatch(html, /arrange payment|email you about payment|payment details by email|charged today|email you separately/i);
  }
  assert.match(render(link), /Pay \$497 through Stripe to confirm/);
});
