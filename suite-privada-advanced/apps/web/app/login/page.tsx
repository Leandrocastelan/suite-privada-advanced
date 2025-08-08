'use client';
import { useState } from 'react';
export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e:any){ e.preventDefault();
    await fetch(process.env.NEXT_PUBLIC_API_BASE+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({email,password})});
    window.location.href='/';
  }
  return <form onSubmit={submit}>
    <h1>Entrar</h1>
    <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
    <input placeholder="senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button>Entrar</button>
  </form>;
}
