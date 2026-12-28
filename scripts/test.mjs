import {readFile,stat} from 'node:fs/promises';
import {join,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {languages} from './locales.mjs';
const out=fileURLToPath(new URL('../dist/',import.meta.url));
const basePath=String(process.env.DOCS_BASE_PATH||'/').replace(/^\/+|\/+$/g,'');
const base=basePath?'/'+basePath+'/':'/';
const p=['','getting-started','configuration','writing','features','community','deployment','upgrade','faq','reference'];
let urls=0,entries=0;
const editions=[...languages,...languages.map(lang=>({...lang,prefix:lang.prefix+'hugo/',platform:'hugo'}))];
for(const lang of editions){
 for(const slug of p){
  const file=join(out,lang.prefix,slug,'index.html'),html=await readFile(file,'utf8');
  assert.ok(html.includes('<html lang="'+lang.id+'">'),'locale tag');
  assert.match(html,/<meta name="viewport"/);
  assert.match(html,/<dialog class="search-dialog"/);
  assert.match(html,/<details class="language-menu"/);
  assert.match(html,/<nav class="platform-switch"/);
  const switches=[...html.matchAll(/<nav class="platform-switch"[^>]*>(.*?)<\/nav>/g)];
  assert.equal(switches.length,2);
  const localePrefix=lang.prefix.replace(/hugo\/$/,'');
  for(const [,nav] of switches){
    for(const target of ['hexo','hugo']){
      const targetPath=base+localePrefix+(target==='hugo'?'hugo/':'')+(slug?slug+'/':'');
      assert.ok(nav.includes('href="'+targetPath+'"'),'platform switch should preserve section: '+targetPath);
    }
  }

  const demo=lang.platform==='hugo'?'https://hugo.mxsong.com/':'https://hexo.mxsong.com/';
  const header=html.match(/<nav class="top-links"[^>]*>(.*?)<\/nav>/)?.[1]||'';
  const sidebar=html.match(/<section class="sidebar-links"[^>]*>(.*?)<\/section>/)?.[1]||'';
  assert.ok(header.includes('href="https://mxsong.com/"'),'header demo link must point to main site');
  assert.ok(sidebar.includes('href="'+demo+'"'),'sidebar demo link must match platform');
  assert.ok(html.includes('<a href="https://mxsong.com/">MXSONG</a>'),'author link must remain the main site');
  if(!slug){
    assert.ok(html.includes('class="outline-btn" href="https://mxsong.com/"'),'homepage demo link must point to main site');
    const cards=[...html.matchAll(/<div class="guide-card platform-card"><div class="platform-card-top"><h3>(Hexo|Hugo)<\/h3>.*?<div class="platform-card-links">(.*?)<\/div>/g)];
    assert.equal(cards.length,2);
    for(const [,edition,card] of cards)assert.ok(card.includes('href="'+(edition==='Hugo'?'https://hugo.mxsong.com/':'https://hexo.mxsong.com/')+'"'),'platform card demo link must match '+edition);
  }

  assert.match(html,/<button class="theme-toggle"/);
  assert.ok(html.includes('data-search-index="'+base+lang.prefix+'search-index.json"'));
  assert.ok(!html.includes('undefined'));
  for(const target of languages)assert.ok(html.includes('hreflang="'+target.id+'"'),'missing locale alternate');
  for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^https?:\/\/|^mailto:/i.test(href))continue;
    const url=new URL(href,'https://test.invalid'+base+lang.prefix+(slug?slug+'/':''));
    assert.ok(url.pathname.startsWith(base),'invalid link: '+href);
    const pathname=decodeURIComponent(url.pathname.slice(base.length)),dest=join(out,pathname,extname(pathname)?'':'index.html');
    assert.ok((await stat(dest)).isFile(),href);
    if(url.hash){const destHtml=await readFile(dest,'utf8');assert.ok(destHtml.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),href);}
    urls++;
  }
 }
 const search=JSON.parse(await readFile(join(out,lang.prefix,'search-index.json'),'utf8'));
 assert.ok(search.length>(lang.platform==='hugo'?25:40));
 for(const item of search){
  assert.ok(item.title.startsWith(lang.platform==='hugo'?'Hugo · ':'Hexo · '));
  assert.ok(item.title&&item.url.startsWith(base+lang.prefix)&&typeof item.text==='string');
  const url=new URL(item.url,'https://test.invalid'),dest=join(out,decodeURIComponent(url.pathname.slice(base.length)),'index.html');
  assert.ok((await stat(dest)).isFile());if(url.hash)assert.ok((await readFile(dest,'utf8')).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'));
 }
 for(const term of ['Markdown','guestbook','Giscus',lang.platform==='hugo'?'hugo --minify':'npm ci','zh-TW','search_full_text','color_mode'])assert.ok(search.some(item=>(item.title+' '+item.text).includes(term)),term);
 const feature=await readFile(join(out,lang.prefix,'features','index.html'),'utf8');
 const term={en:'Local full-text search','zh-CN':'本地全文搜索','zh-TW':'本地全文搜尋'}[lang.id];
 assert.ok(lang.platform==='hugo'?feature.includes('pine-search.json'):feature.includes(term),lang.id);
 entries+=search.length;
 console.log(lang.id+': '+p.length+' pages, '+search.length+' search entries');
}
const map=await readFile(join(out,'sitemap.xml'),'utf8');
for(const lang of editions)for(const slug of p)assert.ok(map.includes('https://pine-docs.mxsong.com'+base+lang.prefix+(slug?slug+'/':'')));
console.log('Validated '+p.length*editions.length+' pages, '+urls+' internal links, '+entries+' search records');
