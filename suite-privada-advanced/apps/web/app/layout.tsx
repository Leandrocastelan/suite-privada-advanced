export const metadata = { title: 'Suite Privada' };
export default function RootLayout({ children }: any) {
  return (
    <html lang="pt-BR"><body>
      <nav className="flex gap-3">
        <a href="/">Feed</a>
        <a href="/upload">Upload</a>
        <a href="/chat">Chat</a>
        <a href="/bookings">Reservas</a>
        <a href="/settings">Configurações</a>
      </nav>
      <hr className="my-4" />
      {children}
    </body></html>
  );
}
