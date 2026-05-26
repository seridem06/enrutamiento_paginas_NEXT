interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
}

export async function generateStaticParams() {
  const res = await fetch('https://dummyjson.com/products');
  const data = await res.json();
  return data.products.map((product: Product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });
  const product: Product = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="mt-2 font-semibold">Precio: ${product.price}</p>
    </div>
  );
}