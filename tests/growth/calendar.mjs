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
    assert.match(render(value), /arrange payment and your consultation/);
  }
});
