import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { languages, links, hugoLinks, hugoUI } from './locales.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const basePath = String(process.env.DOCS_BASE_PATH || '/').replace(/^\/+|\/+$/g,'');
if (!/^[A-Za-z0-9/_-]*$/.test(basePath)) throw new Error('DOCS_BASE_PATH must be a URL path');
const base = basePath ? '/'+basePath+'/' : '/';
const origin = String(process.env.DOCS_ORIGIN || 'https://pine-docs.mxsong.com').replace(/\/+$/,'');
if (!/^https?:\/\/[^\s<>"']+$/.test(origin)) throw new Error('Invalid DOCS_ORIGIN');
const platforms={hexo:{name:'Hexo',version:'1.3.4',links},hugo:{name:'Hugo',version:'1.0.0',links:hugoLinks}};
const platform=lang=>platforms[lang.platform||'hexo'];
const localized=lang=>lang.platform==='hugo'?hugoUI(lang):lang.ui;
const alternateLangs=lang=>languages.map(item=>lang.platform==='hugo'?{...item,prefix:item.prefix+'hugo/',platform:'hugo'}:item);
const platformUrl=(lang,id)=>base+lang.prefix.replace(/hugo\/$/,'')+(id==='hugo'?'hugo/':'');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=html=>html.replace(/<[^>]*>/g,' ').replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi,(all,dec,hex,name)=>{
 const n=dec?parseInt(dec,10):hex?parseInt(hex,16):0;
 if(n>0&&n<=0x10ffff)return String.fromCodePoint(n);
 return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '})[name?.toLowerCase()]||all;
}).replace(/\s+/g,' ').trim();
const asset=path=>base+String(path||'').replace(/^\/+/, '');
const pageUrl=(lang,slug='')=>base+lang.prefix+(slug?slug+'/':'');
const altLinks=(locale,slug)=>alternateLangs(locale).map(lang=>`<link rel="alternate" hreflang="${lang.id}" href="${esc(origin+pageUrl(lang,slug))}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${esc(origin+pageUrl(alternateLangs(locale)[0],slug))}">`;
const logo=(await readFile(join(root,'assets','pine-mark.svg'),'utf8')).replace('<svg ','<svg width="32" height="32" ');
const arrow='<span aria-hidden="true">→</span>';
const searchIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4 4"/></svg>';
const external='<span class="external" aria-hidden="true">↗</span>';
function switcher(lang,current=""){
 return `<nav class="platform-switch" aria-label="${esc(localized(lang).platformChoice)}">${Object.keys(platforms).map(id=>`<a href="${platformUrl(lang,id)}${current?current+'/':''}"${(lang.platform||'hexo')===id?' aria-current="page"':''}>${platforms[id].name}</a>`).join('')}</nav>`;
}
function header(lang,current){
 const t=localized(lang), url=s=>pageUrl(lang,s), {links,version,name}=platform(lang);
 return `<a class="skip" href="#content">${esc(t.skip)}</a><header class="topbar"><div class="topbar-inner"><a class="brand" href="${url('')}" aria-label="${esc(t.docHome)}">${logo}<span>Pine <small>${esc(t.docName)}</small></span></a><div class="header-actions">${switcher(lang,current)}<button type="button" class="search-open">${searchIcon}<span>${esc(t.search)}</span><kbd>Ctrl K</kbd></button><nav class="top-links" aria-label="${esc(t.directory)}"><a href="${url('getting-started')}">${esc(t.guide)}</a><a href="${url('reference')}">${esc(t.config)}</a><a href="https://mxsong.com/">${esc(t.demo)} ${external}</a><a href="${links.source}">GitHub ${external}</a></nav><details class="language-menu"><summary aria-label="${esc(t.language)}"><span aria-hidden="true">文</span><span class="language-label">${esc(lang.label)}</span><span aria-hidden="true">▾</span></summary><div>${alternateLangs(lang).map(item=>`<a href="${pageUrl(item,current)}" lang="${item.id}" hreflang="${item.id}"${item.id===lang.id?' aria-current="true"':''}>${esc(item.label)}</a>`).join('')}</div></details><button class="theme-toggle" aria-label="${esc(t.theme)}" type="button" title="${esc(t.theme)}"><span class="mode-icon" aria-hidden="true">☾</span></button><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navigation" aria-label="${esc(t.nav)}">☰</button></div></div></header>`;
}
function side(lang,current){
 const t=localized(lang),url=s=>pageUrl(lang,s), {links,version,name}=platform(lang);
 return `<aside class="sidebar" id="navigation"><nav aria-label="${esc(t.directory)}"><div class="sidebar-meta"><span>${name} · ${esc(t.directory)}</span><a href="${links.releases}">v${version}</a></div>${switcher(lang,current)}${t.groups.map(([label,items])=>`<section><h2>${esc(label)}</h2>${items.map(([slug,title])=>`<a href="${url(slug)}"${slug===current?' class="current" aria-current="page"':''}>${esc(title)}</a>`).join('')}</section>`).join('')}<section class="sidebar-links"><h2>${esc(t.related)}</h2><a href="https://mxsong.com/">${esc(t.demo)} ${external}</a><a href="${links.source}">GitHub ${external}</a><a href="${links.releases}">${esc(t.release)} ${external}</a><a href="${links.source}/issues">${esc(t.issues)} ${external}</a></section></nav></aside>`;
}
function dialog(lang){const t=localized(lang);
 return `<dialog class="search-dialog" aria-labelledby="search-title"><div class="search-heading"><h2 id="search-title">${esc(t.search)}</h2><button type="button" class="search-close" aria-label="${esc(t.closeSearch)}">×</button></div><label class="search-input-wrap">${searchIcon}<input type="search" id="docs-search" placeholder="${esc(t.placeholder)}" autocomplete="off" aria-label="${esc(t.keyword)}"></label><p class="search-status" aria-live="polite">${esc(t.initialSearch)}</p><div class="search-results"></div><div class="search-hint"><kbd>Esc</kbd> ${esc(t.searchHint)}</div></dialog>`;
}
function footer(lang){const t=localized(lang),{links}=platform(lang);
 return `<footer class="footer"><div><strong>Pine</strong> · ${esc(t.footer)}</div><span>© <a href="https://mxsong.com/">MXSONG</a> · <a href="${links.source}/blob/main/LICENSE">${esc(t.license)}</a> · <a href="${links.source}">${esc(t.source)}</a></span></footer>`;
}
const clientKeys=['initialSearch','searching','matches','noMatch','unavailable','copy','copyLabel','copied','copyFail','nav'];
function layout(lang,{title,desc,current='',group='',body,toc=[],isHome=false,is404=false}){
 const t=localized(lang), url=s=>pageUrl(lang,s), {links,version,name}=platform(lang);
 const client=Object.fromEntries(clientKeys.map(key=>[key,t[key]]));
 return `<!doctype html><html lang="${lang.id}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(isHome?t.fullName:title+' | Pine '+t.docName)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#174839"><meta name="color-scheme" content="light dark"><link rel="canonical" href="${esc(origin+url(current))}">${altLinks(lang,current)}<link rel="icon" href="${asset('assets/favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${asset('assets/style.css')}"><script src="${asset('assets/app.js')}" defer></script>${is404?'<meta name="robots" content="noindex">':''}</head><body data-base="${esc(base)}" data-search-index="${url('')+'search-index.json'}" data-strings="${esc(JSON.stringify(client))}">${header(lang,current)}${isHome||is404?`<main id="content" class="home">${body}</main><div class="home-footer">${footer(lang)}</div><div class="mobile-home-sidebar">${side(lang,current)}</div>`:`<div class="docs-shell">${side(lang,current)}<main class="doc-main" id="content"><div class="doc-head"><div class="breadcrumb"><a href="${url('')}">${esc(t.docs)} · ${name}</a><span>/</span><span>${esc(group)}</span></div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div><article class="prose">${body}</article>${footer(lang)}</main><aside class="toc" aria-label="${esc(t.toc)}"><h2>${esc(t.toc)}</h2>${toc.map(h=>`<a class="level-${h.level}" href="#${encodeURIComponent(h.id)}">${esc(h.title)}</a>`).join('')}</aside></div>`}${dialog(lang)}<button class="back-top" type="button" aria-label="${esc(t.top)}" hidden>↑</button></body></html>`;
}
function home(lang){
 const t=localized(lang),url=s=>pageUrl(lang,s), {links,version,name}=platform(lang);
 return `<section class="hero-doc"><div class="hero-content"><div class="eyebrow"><span class="version-dot"></span> ${esc(t.stable)} v${version}</div><h1>Pine <span>${esc(t.heroName)}</span></h1><p class="hero-tagline">${esc(t.tagline)}</p><p class="hero-description">${esc(t.heroDesc)}</p><div class="hero-buttons"><a class="primary-btn" href="${url('getting-started')}">${esc(t.start)} ${arrow}</a><a class="outline-btn" href="https://mxsong.com/">${esc(t.demo)} ${external}</a><a class="text-btn" href="${links.source}">${esc(t.viewGitHub)} ${external}</a></div><div class="hero-pills">${t.pills.map(p=>`<span>${esc(p)}</span>`).join('')}</div></div><div class="hero-art"><img src="${asset(lang.platform==='hugo'?'assets/pine-forest-hugo.svg':'assets/pine-forest.svg')}" alt="${esc(t.forestAlt)}" width="440" height="380"></div></section><section class="home-section platform-section"><div class="section-title"><div><p class="kicker">PINE</p><h2>${esc(t.platformChoice)}</h2></div></div><div class="platform-cards">${Object.entries(platforms).map(([id,p])=>`<div class="guide-card platform-card"><div class="platform-card-top"><h3>${p.name}</h3><span class="eyebrow">v${p.version}</span></div><p>${esc(t.platformDescriptions[id])}</p><div class="platform-card-links"><a href="${platformUrl(lang,id)}getting-started/">${esc(t.start)} ${arrow}</a><a href="${p.links.demo}">${esc(t.demo)} ${external}</a><a href="${p.links.source}">GitHub ${external}</a></div></div>`).join('')}</div></section><section class="home-section"><div class="section-title"><div><p class="kicker">DOCUMENTATION</p><h2>${esc(t.startHere)}</h2></div><a class="section-link" href="${url('reference')}">${esc(t.fullReference)} ${arrow}</a></div><div class="guide-cards">${t.cards.map(([slug,title,desc],n)=>`<a class="guide-card" href="${url(slug)}"><span class="card-number">${String(n+1).padStart(2,'0')}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p><span class="card-cta">${esc(t.readGuide)} ${arrow}</span></a>`).join('')}</div></section><section class="quick-build"><div><p class="kicker">QUICK START</p><h2>${esc(t.quickTitle)}</h2><p>${esc(t.quickDesc)}</p><a href="${url('getting-started')}">${esc(t.quickLink)} ${arrow}</a></div><pre><code>${esc(t.quickCode || "git clone https://github.com/dreamay/hexo-theme-pine.git themes/pine\nnpm ci --prefix themes/pine\nnpm install hexo-renderer-ejs\n# _config.yml: theme: pine\nnpx hexo generate")}</code></pre></section>`;
}
const headingSlug=text=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').trim().replace(/\s+/g,'-')||'section';
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await cp(join(root,'assets'),join(out,'assets'),{recursive:true});
const sitemap=[];
for(const lang of [...languages,...languages.map(item=>({...item,prefix:item.prefix+'hugo/',platform:'hugo'}))]){
 const t=localized(lang),localeDir=join(out,lang.prefix),url=s=>pageUrl(lang,s);
 await mkdir(localeDir,{recursive:true});
 const pages=t.groups.flatMap(([group,items])=>items.map(([slug,title,desc])=>({slug,title,desc,group})));
 const index=[];
 for(const [i,page] of pages.entries()){
  const markdown=await readFile(join(root,'docs',lang.folder,lang.platform==='hugo'?'hugo':'',page.slug+'.md'),'utf8');
  let body=marked.parse(markdown);
  const toc=[],used=new Set();
  body=body.replace(/<h([2-4])>([\s\S]*?)<\/h\1>/g,(all,level,content)=>{
   const title=plain(content),prefix=headingSlug(title);
   let id=prefix;for(let n=2;used.has(id);n++)id=prefix+'-'+n;
   used.add(id);toc.push({level:Number(level),title,id});
   return `<h${level} id="${esc(id)}">${content}<a href="#${encodeURIComponent(id)}" class="heading-anchor" aria-label="${esc(t.anchor)}">#</a></h${level}>`;
  });
  for(const [j,h] of toc.entries()){
   const start=body.indexOf(`id="${h.id}"`);
   const next=toc[j+1];const end=next?body.lastIndexOf('<h',body.indexOf(`id="${next.id}"`)):body.length;
   const section=body.slice(start,end).replace(/^id="[^"]+">/,'');
   index.push({title:platform(lang).name+' · '+page.title+' · '+h.title,url:url(page.slug)+'#'+encodeURIComponent(h.id),text:plain(section).replace(/^.*?#\s*/,'')});
  }
  index.push({title:platform(lang).name+' · '+page.title,url:url(page.slug),text:plain(body)});
  const prev=pages[i-1],next=pages[i+1];
  body+=`<div class="pager">${prev?`<a href="${url(prev.slug)}"><small>← ${esc(t.prev)}</small><strong>${esc(prev.title)}</strong></a>`:'<span></span>'}${next?`<a href="${url(next.slug)}"><small>${esc(t.next)} →</small><strong>${esc(next.title)}</strong></a>`:''}</div>`;
  const dest=join(localeDir,page.slug,'index.html');
  await mkdir(dirname(dest),{recursive:true});
  await writeFile(dest,layout(lang,{...page,current:page.slug,body,toc}));
  sitemap.push(origin+url(page.slug));
 }
 await writeFile(join(localeDir,'index.html'),layout(lang,{title:t.fullName,desc:t.homeDesc,body:home(lang),isHome:true}));
 await writeFile(join(localeDir,'search-index.json'),JSON.stringify(index));
 await writeFile(join(localeDir,'404.html'),layout(lang,{title:t.notFoundTitle,desc:t.notFoundDesc,body:`<section class="notfound"><span>404</span><h1>${esc(t.notFoundTitle)}</h1><p>${esc(t.notFoundDesc)}</p><a class="primary-btn" href="${url('')}">${esc(t.home)}</a></section>`,is404:true}));
 sitemap.push(origin+url(''));
 console.log(`${lang.id} ${platform(lang).name}: ${pages.length+1} content pages, ${index.length} search entries`);
}
await writeFile(join(out,'.nojekyll'),'');
await writeFile(join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin}${asset('sitemap.xml')}\n`);
await writeFile(join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemap.map(url=>`<url><loc>${esc(url)}</loc></url>`).join('')}</urlset>\n`);
console.log('Base '+base+'; sitemap '+sitemap.length+' URLs');
