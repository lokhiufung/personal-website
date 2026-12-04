const assert = require('node:assert/strict');
const { getActiveHref, getNavigationOffset } = require('../demo/assets/js/site.js');
const sections = [
    { href: '#home', top: 0 },
    { href: '#case-studies', top: 900 },
    { href: '#blog', top: 2400 },
];
const active = (scrollY, height = 709, nav = 112) =>
    getActiveHref(sections, scrollY, getNavigationOffset(height, nav));
// Supplied screenshot: next section starts 232px below the viewport top.
assert.equal(active(668), '#case-studies');
assert.equal(active(0), '#home');
// A small glimpse of the next section at the bottom does not change selection.
assert.equal(active(300), '#home');
// Both navigation targets activate when aligned immediately below the header.
assert.equal(active(900 - 112), '#case-studies');
assert.equal(active(2400 - 112), '#blog');
assert.equal(active(900 - 72, 900, 72), '#case-studies');
assert.equal(active(2400 - 72, 900, 72), '#blog');
// Returning to the previous section updates the highlight again.
assert.equal(active(1500), '#case-studies');
assert.equal(active(0, 900, 72), '#home');
console.log('PASS: navigation tracks mobile screenshot, desktop/mobile anchors, and reverse scrolling.');
