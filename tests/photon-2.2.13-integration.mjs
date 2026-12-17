// Replaces the current project. Run in the isolated instance started by launch-test.ps1.
import assert from 'node:assert/strict';

const endpoint = process.argv[2] ?? 'http://127.0.0.1:8766/mcp';
let sequence = 0;

async function tool(name, args = {}) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: ++sequence,
      method: 'tools/call',
      params: { name, arguments: args },
    }),
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.error, undefined, JSON.stringify(body));
  assert.equal(body.result.isError, false, JSON.stringify(body.result));
  return body.result.structuredContent;
}

await tool('photon_open_editor');
await tool('photon_new_project');

const types = await tool('photon_list_object_types');
const trailTypes = types.objects.filter(type => type.toLowerCase().includes('trail'));
assert.equal(trailTypes.length, 2, `Expected Trail and AraTrail object types, got ${trailTypes}`);

const objects = [];
for (const type of trailTypes) {
  const description = await tool('photon_describe_object_type', { type });
  const fields = description.dataSchema.fields.config.fields;
  assert.ok(fields.maxLength, `${type} schema is missing maxLength`);
  assert.ok(fields.lengthFade, `${type} schema is missing lengthFade`);

  const created = await tool('photon_create_object', {
    type,
    name: `Photon 2.2.13 ${type}`,
    patch: { config: { maxLength: 24, lengthFade: 6 } },
  });
  const object = await tool('photon_get_object', { object: created.id });
  assert.equal(object.json.data.config.maxLength, 24);
  assert.equal(object.json.data.config.lengthFade, 6);
  objects.push({ id: created.id, type });
}

const path = 'mcp-upgrade/photon-2.2.13-trail-fields.fxproj';
await tool('photon_save_project', { path });
await tool('photon_new_project');
await tool('photon_open_project', { path });

for (const object of objects) {
  const reopened = await tool('photon_get_object', { object: object.id });
  assert.equal(reopened.json.data.config.maxLength, 24, `${object.type} maxLength did not survive reload`);
  assert.equal(reopened.json.data.config.lengthFade, 6, `${object.type} lengthFade did not survive reload`);
}

console.log('PASS: Photon 2.2.13 Trail/AraTrail fields, JSON patch and .fxproj roundtrip.');
