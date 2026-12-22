const HF='160b499fce2b72028bde7f9de54fa62796bb6d016615c85816cbedda442b7962',HO='0d416b36c666745fd0512d83b132c6096ccfc00e009483c0974e321126d4a183';
const N={edits:'f',log:'f',logel:'f',ocmt:'o',site:'f',days:'f'};
const cls=n=>Object.prototype.hasOwnProperty.call(N,n)?N[n]:(/^wa-[0-9a-f]{24}$/.test(n)?'f':null);
const HD={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'};
async function h(s){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
export async function onRequest({request,env,params}){
  const n=String(params.name||'');if(!cls(n)||!env.STORE)return new Response('',{status:404,headers:HD});
  if(request.method==='GET'){const v=await env.STORE.get(n,'arrayBuffer');return v?new Response(v,{headers:{...HD,'Content-Type':'application/octet-stream'}}):new Response('',{status:404,headers:HD})}
  if(request.method==='PUT'){
    const t=request.headers.get('X-W')||'';if(t.length!==64)return new Response('',{status:403,headers:HD});
    const th=await h(t);if(!(th===HF||(cls(n)==='o'&&th===HO)))return new Response('',{status:403,headers:HD});
    const b=await request.arrayBuffer();if(b.byteLength<29||b.byteLength>20e6)return new Response('',{status:413,headers:HD});
    await env.STORE.put(n,b);return new Response('',{status:204,headers:HD})}
  return new Response('',{status:405,headers:{...HD,Allow:'GET, PUT'}})}
