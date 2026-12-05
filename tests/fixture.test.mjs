import test from "node:test";
import assert from "node:assert/strict";
import { ACTIONS, assertAction, FIXTURE } from "../mcp/fixture.mjs";

test("only explicitly enumerated fixture actions pass",()=>{
  for(const action of ACTIONS) assert.equal(assertAction(action),action);
  for(const action of ["navigate","evaluate","../reset","#toggle","http://example.com",null]) assert.throws(()=>assertAction(action));
});
test("fixture is self-contained and sets a restrictive CSP",()=>{
  assert.match(FIXTURE,/default-src 'none'/);
  assert.match(FIXTURE,/form-action 'none'/);
  for(const action of ACTIONS) assert.ok(FIXTURE.includes('id="'+action+'"'));
  assert.doesNotMatch(FIXTURE,/<(?:iframe|form|link)\b|(?:src|href)\s*=/i);
});
