'use client';
import { useState } from 'react';
export default function Upload() {
  const [file,setFile]=useState<File|null>(null);
  async function send(e:any){ e.preventDefault(); if(!file) return;
    const pres = await fetch(process.env.NEXT_PUBLIC_API_BASE+'/media/presign',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contentType:file.type})}).then(r=>r.json());
    await fetch(pres.url,{method:'PUT',body:file,headers:{'Content-Type':file.type}});
    await fetch(process.env.NEXT_PUBLIC_API_BASE+'/media/notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:pres.key})});
    alert('Enviado');
  }
  return <form onSubmit={send}>
    <h1>Upload</h1>
    <input type="file" onChange={e=>setFile(e.target.files?.[0]||null)} />
    <button>Enviar</button>
  </form>;
}
