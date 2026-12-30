const assert = require('node:assert/strict')
const {grant} = require('./grant.cjs')
const cases = [
  ['Requested Viewer; granting Editor', 'editor'],
  ['Requested Editor; granting Viewer', 'viewer'],
  ['Share with Alex Viewer', 'viewer'],
  ['Permission: Editor', 'editor'],
  ['Share with Alex Viewer or Editor', null],
  ['Permission: Viewer; granting Editor', null],
  ['Do not grant Editor', null],
  ['Share with Alex', null]
]
for (const [text, expected] of cases) assert.equal(grant(text), expected, text)
console.log('Approval Lens passed', cases.length, 'synthetic parsing cases')
