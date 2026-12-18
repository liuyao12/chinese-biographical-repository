/** Offline view contract. No browser, HTTP, or external resources. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {t} from '../assets/i18n.js';

class Element {
  children=[];
  attrs={};
  style={setProperty(){}};
  value='';
  textContent='';
  constructor(tag){ this.tag=tag; }
  setAttribute(k,v){ this.attrs[k]=v; }
  append(...nodes){ this.children.push(...nodes); }
  replaceChildren(...nodes){ this.children=nodes; }
}
test('calendar filters, citations, leap day and rolling window',async()=>{
  const html=readFileSync(new URL('../calendar.html',import.meta.url),'utf8');
  const els=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Element(m[1])]));
  const original=globalThis.fetch;
  const get=id=>els[id];
  const has=id=>get('records').children.some(e=>e.id===id);
  const tick=()=>new Promise(resolve=>setImmediate(resolve));
  try {
    globalThis.document={getElementById:get,createElement:tag=>new Element(tag)};
    globalThis.Option=class {constructor(text,value){this.text=text;this.value=value;}};
    globalThis.window={addEventListener(){}};
    globalThis.location={search:''};
    globalThis.history={replaceState(){}};
    globalThis.matchMedia=()=>({matches:false});
    globalThis.fetch=async path=>{
      assert.match(path,/^data\/(lunar|corpus\/shiji)\/[\w-]+\.json$/);
      return {ok:true,json:()=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)))};
    };
    await import('../assets/lunar.js');
    await tick();
    assert.equal(t('Historical calendar'),'歷史日曆');
    assert.equal(get('days').children.length,30);
    assert.equal(get('months').children.length,12);
    assert(has('changan-316'));
    assert(has('white-tiger-79'));
    for (const [key,val] of Object.entries({importance:'2',category:'戰事',source:'jinshu',dynasty:'東晉'})) get(key).value=val;
    await get('filters').onchange();
    assert(has('shu-346'));
    assert.equal(get('records').children.length,1);
    for (const key of ['importance','category','source','dynasty']) get(key).value='';
    get('months').children[0].onclick();
    get('days').children[0].onclick();
    await tick();
    const inauguration=get('records').children.find(e=>e.id==='zhou-enthrone-557');
    const related=inauguration.children.find(el=>el.className==='siblings');
    assert(related.children.some(el=>el.href==='#zhou-pardon-557'));
    get('months').children[9].onclick();
    get('days').children[1].onclick();
    await tick();
    const change=get('records').children.find(e=>e.id==='liang-era-555');
    assert.equal(change.children.filter(el=>el.className==='witness warning').length,2);
    get('intercalary').onclick();
    get('months').children[0].onclick();
    get('days').children[5].onclick();
    await tick();
    assert(has('shao-426'));
    get('regular').onclick();
    get('months').children[10].onclick();
    get('days').children[29].onclick();
    await tick();
    assert(has('eclipse-178'));
    const eclipse=get('records').children.find(x=>x.id==='eclipse-178');
    assert.equal(eclipse.children.filter(x=>x.tag==='blockquote').length,3);
    get('special').onclick();
    assert.equal(get('months').children.length,2);
    const now=Date.now;
    try {
      Date.now=()=>Date.UTC(2026,11,19);
      get('ahead').onclick();
      await tick();
      assert(has('birth-su')&&has('birth-hu')&&has('birth-wang'));
    } finally {Date.now=now;}
  } finally {
    globalThis.fetch=original;
    for (const key of ['document','Option','location','window','history','matchMedia']) delete globalThis[key];
  }
});
