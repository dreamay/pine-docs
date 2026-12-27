import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT||4173),base=String(process.env.DOCS_BASE_PATH||'/').replace(/^\/+|\/+$/g,'');
createServer(async(req,res)=>{
  try{
    let url=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(base){const prefix='/'+base+'/';if(!url.startsWith(prefix))throw new Error('invalid base');url=url.slice(prefix.length);}
    let target=resolve(root,'.'+(url.startsWith('/')?url:'/'+url));
    if(target!==resolve(root)&&!target.startsWith(resolve(root)+sep))throw new Error('invalid path');
    if((await stat(target)).isDirectory())target=join(target,'index.html');
    res.setHeader('Content-Type',types[extname(target)]||'application/octet-stream');
    res.end(await readFile(target));
  }catch{res.statusCode=404;res.setHeader('Content-Type',types['.html']);res.end(await readFile(join(root,'404.html')));}
}).listen(port,'0.0.0.0',()=>console.log('Preview: http://localhost:'+port+'/'+(base?base+'/':'')));
