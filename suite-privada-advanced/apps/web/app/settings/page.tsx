'use client';
export default function Settings(){
  async function exp(){ const r = await fetch(process.env.NEXT_PUBLIC_API_BASE+'/account/export'); const j=await r.json(); const blob=new Blob([JSON.stringify(j,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='meus-dados.json'; a.click(); }
  async function del(){ await fetch(process.env.NEXT_PUBLIC_API_BASE+'/account/delete',{method:'POST'}); alert('Conta marcada como excluída.'); }
  return <div><h1>Configurações</h1><button onClick={exp}>Exportar dados</button> <button onClick={del}>Excluir conta</button></div>;
}
