'use client';
import { useState } from 'react';
export default function Register() {
  const [email,setEmail]=useState(''); const [username,setUsername]=useState(''); const [password,setPassword]=useState('');
  async function submit(e:any){ e.preventDefault();
    await fetch(process.env.NEXT_PUBLIC_API_BASE+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,username,password,consents:{terms:true,privacy:true,adult:true}})});
    window.location.href='/login';
  }
  return <form onSubmit={submit}>
    <h1>Criar conta</h1>
    <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
    <input placeholder="usuário" value={username} onChange={e=>setUsername(e.target.value)} /><br/>
    <input placeholder="senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <label><input type="checkbox" defaultChecked /> Aceito os termos</label><br/>
    <button>Cadastrar</button>
  </form>;
}
