import test from 'node:test';import assert from 'node:assert';
import {FLAVOURS,packTotal,canAdd} from '../flavours.js';
test('4 flavours unique',()=>{assert.equal(FLAVOURS.length,4);assert.equal(new Set(FLAVOURS.map(f=>f.id)).size,4)});
test('pack total',()=>{assert.equal(packTotal(['rhubarb','pea']),208);assert.equal(packTotal([]),0);assert.equal(packTotal(['nope']),0)});
test('12 cap',()=>{assert.equal(canAdd(Array(11)),true);assert.equal(canAdd(Array(12)),false)});
