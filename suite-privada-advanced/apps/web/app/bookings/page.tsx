'use client';
export default function Bookings(){
  async function criar(){
    await fetch(process.env.NEXT_PUBLIC_API_BASE+'/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({buyerId:1,sellerId:2,start:new Date(),end:new Date(Date.now()+3600000),amountCents:10000})});
    alert('Reserva criada com escrow simulado.');
  }
  return <div><h1>Reservas</h1><button onClick={criar}>Criar reserva</button></div>;
}
