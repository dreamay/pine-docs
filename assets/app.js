(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const dialog = $('.search-dialog');
  const input = $('#docs-search');
  const results = $('.search-results');
  const status = $('.search-status');
  const base = document.body.dataset.base || '/';
  const strings=JSON.parse(document.body.dataset.strings||'{}');
  const t=(key)=>strings[key]||key;
  const indexPath=document.body.dataset.searchIndex||base+'search-index.json';
  const create = (name, text, cls) => {
    const el=document.createElement(name);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;
  };
  let indexPromise;
  const loadIndex=()=> indexPromise || (indexPromise=fetch(indexPath,{credentials:'same-origin'})
    .then(response=>{if(!response.ok)throw new Error('搜索索引不可用');return response.json();})
    .catch(error=>{indexPromise=undefined;throw error;}));
  const normalize = str => String(str||'').normalize('NFKC').toLowerCase();
  const displayText = (text, terms) => {
    const lower=normalize(text),at=Math.min(...terms.map(term=>lower.indexOf(term)).filter(i=>i>=0));
    const start=Number.isFinite(at)?Math.max(0,at-28):0;
    return (start?'…':'')+text.slice(start,start+144)+(text.length>start+144?'…':'');
  };
  let generation=0;
  async function search(){
    const id=++generation;
    const value=normalize(input.value).trim();
    results.replaceChildren();
    if(!value){status.textContent=t('initialSearch');return;}
    status.textContent=t('searching');
    try{
      const records=await loadIndex();
      if(id!==generation)return;
      const terms=value.split(/\s+/).filter(Boolean);
      const found=records.map(record=>{
        const title=normalize(record.title),body=normalize(record.text);
        const exactTitle=title.includes(value),foundAll=terms.every(term=>title.includes(term)||body.includes(term));
        const rank=foundAll?(exactTitle?40:0)+terms.reduce((score,term)=>score+(title.includes(term)?8:0)+(body.includes(term)?2:0),0)+(body.includes(value)?5:0):0;
        return {record,rank};
      }).filter(x=>x.rank>0).sort((a,b)=>b.rank-a.rank);
      status.textContent=found.length?t('matches').replace('{count}',found.length):t('noMatch');
      for(const {record} of found.slice(0,20)){
        if(typeof record.url!=='string'||!record.url.startsWith(base)||record.url.startsWith('//'))continue;
        const item=create('a',null,'search-result');item.href=record.url;
        item.append(create('strong',record.title),create('p',displayText(record.text,terms)));
        results.append(item);
      }
    }catch{if(id===generation)status.textContent=t('unavailable');}
  }
  function openSearch(){if(!dialog.open){dialog.showModal();input.focus();}else input.focus();}
  document.querySelectorAll('.search-open').forEach(el=>el.addEventListener('click',openSearch));
  $('.search-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  input.addEventListener('input',search);
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();openSearch();}
    if(event.key==='Escape'&&$('.sidebar.open'))setMenu(false);
  });
  const sidebar=$('#navigation'),toggle=$('.nav-toggle');
  function setMenu(open){if(sidebar){sidebar.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));}}
  if(sidebar){toggle.addEventListener('click',()=>setMenu(!sidebar.classList.contains('open')));sidebar.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});document.addEventListener('click',event=>{if(sidebar.classList.contains('open')&&!sidebar.contains(event.target)&&!toggle.contains(event.target))setMenu(false);});}
  else{
    toggle.addEventListener('click',()=>location.href=base+'getting-started/');
    toggle.setAttribute('aria-label',t('nav'));
    toggle.removeAttribute('aria-controls');
  }
  const modeIcon=$('.mode-icon');const updateIcon=()=>{modeIcon.textContent=root.dataset.theme==='dark'?'☀':'☾';};root.dataset.theme='light';try{const stored=localStorage.getItem('pine-doc-theme');if(stored==='light'||stored==='dark')root.dataset.theme=stored;}catch{}updateIcon();
  $('.theme-toggle').addEventListener('click',()=>{
    const current=root.dataset.theme||'light';
    const next=current==='dark'?'light':'dark';root.dataset.theme=next;updateIcon();
    try{localStorage.setItem('pine-doc-theme',next);}catch{}
  });
  for(const pre of document.querySelectorAll('.prose pre,.quick-build pre')){
    const code=pre.querySelector('code');if(!code)continue;
    const wrapper=create('div',null,'code-wrap');pre.before(wrapper);wrapper.append(pre);
    const button=create('button',t('copy'),'copy-code');button.type='button';button.setAttribute('aria-label',t('copyLabel'));
    button.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(code.textContent);button.textContent=t('copied');}
      catch{button.textContent=t('copyFail');const selection=getSelection(),range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);}
      setTimeout(()=>{button.textContent=t('copy');},1600);
    });wrapper.append(button);
  }
  const languageMenu=$('.language-menu');document.addEventListener('click',e=>{if(languageMenu.open&&!languageMenu.contains(e.target))languageMenu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&languageMenu.open){languageMenu.open=false;languageMenu.querySelector('summary').focus();}});
  const topButton=$('.back-top');
  const updateTop=()=>{topButton.hidden=window.scrollY<320&&document.activeElement!==topButton;};
  window.addEventListener('scroll',updateTop,{passive:true});topButton.addEventListener('blur',updateTop);
  topButton.addEventListener('click',()=>{document.querySelector('.brand').focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
  updateTop();
  const tocLinks=[...document.querySelectorAll('.toc a')];
  if(tocLinks.length){
    const headings=[...document.querySelectorAll('.prose h2[id],.prose h3[id],.prose h4[id]')];
    const update=()=>{let active=headings[0];for(const h of headings){if(h.getBoundingClientRect().top<140)active=h;else break;}tocLinks.forEach(link=>link.classList.toggle('active',decodeURIComponent(link.hash.slice(1))===active?.id));};
    window.addEventListener('scroll',update,{passive:true});update();
  }
})();
