const HVT_PUBLIC_KEY=`-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApi8cOqkjexccQpEan+uR
HfGIdFvLHCqep1FNw2mT3D9t93FP0aOPYCvkpn9pQQ16iTuxYox1u23DZ2kdvpyq
yh8IFo7CFEDQCT067Kay7mPCVbYlLKrc+x9plCqp1IMaT2l7ns2qKQU1XuJh1Np5
1bQl+g9XKas3TfSddeeyorleyv0B4EEN9GnP/5VDplrOus1cyj5NmC9+nmJPbmPI
vvkhi3oAXWDpnjLvLmPurGhq3InTN9j7MbNaScgVA/xSCQ9AOuUdQJCjH6QEGiQ5
+SmpgAgWWgrDuvrNkS0JlvwclAVR9jBgwlJRuAOWwr524C/vxqGmpz+GqdldEETY
LwIDAQAB
-----END PUBLIC KEY-----`;
function b64bytes(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s);return Uint8Array.from(b,c=>c.charCodeAt(0))}
function pemBuf(p){const b=p.replace(/-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----|\s+/g,'');const x=atob(b);return Uint8Array.from(x,c=>c.charCodeAt(0)).buffer}
async function verifyHVT(raw){
 const c=String(raw||'').replace(/\s+/g,'').trim(),p=c.split('.');
 if(p.length!==3||p[0]!=='HVT1')throw new Error('Formato de licencia inválido.');
 const d=b64bytes(p[1]),sig=b64bytes(p[2]);
 const key=await crypto.subtle.importKey('spki',pemBuf(HVT_PUBLIC_KEY),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 const ok=await crypto.subtle.verify({name:'RSASSA-PKCS1-v1_5'},key,sig,d);
 if(!ok)throw new Error('Firma de licencia inválida.');
 const o=JSON.parse(new TextDecoder().decode(d));
 if(o.product!=='VERDAD_RETO')throw new Error('La licencia no corresponde a esta aplicación.');
 if(o.expires&&new Date(o.expires+'T23:59:59')<new Date())throw new Error('La licencia está vencida.');
 return o;
}
