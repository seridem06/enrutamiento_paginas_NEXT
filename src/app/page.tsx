import Link from "next/link";

export default function HomePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">🏠 Página de Inicio</h1>
      <nav className="mt-4 space-x-4">
        <Link href="/about" className="text-blue-600 underline">Acerca</Link>
        <Link href="/products" className="text-blue-600 underline">Productos</Link>
      </nav>
    </div>
  );
}