#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const fn = process.argv[2];
const data = JSON.parse(input);
if (fn === 'map') {
  console.log(Object.entries(data).map(([k,v]) => `${k}=${v}`).join('\n'));
} else if (fn === 'values') {
  console.log(Object.values(data).join('\n'));
} else {
  console.log('Usage: pipe <map|values>');
}
