import assert from 'node:assert/strict'
import {inspectFramePolicy as check} from '../lib/frame-policy.ts'
const parent='https://pts.oleksandr9german.workers.dev',client='https://example.com'
assert.equal(check(parent,client,'DENY',''),'blocked')
assert.equal(check(parent,client,'SAMEORIGIN',''),'blocked')
assert.equal(check(parent,client,'','frame-ancestors \'none\''),'blocked')
assert.equal(check(parent,client,'','frame-ancestors \'self\' https://another.example'),'blocked')
assert.equal(check(parent,client,'DENY','frame-ancestors https://pts.oleksandr9german.workers.dev'),'no-block-header')
assert.equal(check(parent,client,'','frame-ancestors https://*.workers.dev'),'no-block-header')
assert.equal(check(parent,client,'','frame-ancestors https://*.workers.dev; default-src \'none\', frame-ancestors \'none\''),'blocked')
assert.equal(check(parent,client,'','',''), 'unknown')
console.log('Frame policy regression checks passed')
