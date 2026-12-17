import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
async function ProductList() {
  await connection(); // read fresh data on every visit
  const products = await prisma.product.findMany({ orderBy: { id: "asc" } });

  return (
    <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 16 }}>
      {products.map((p) => (
        <li key={p.id} data-testid="product" style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16 }}>
          <h2><Link href={`/products/${p.id}`}>{p.name}</Link></h2>
          <p>{p.description}</p>
          <strong>
            {(p.price / 100).toLocaleString("en-IN", { style: "currency", currency: "INR" })}
          </strong>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      <h1>Kadai Electronics</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList />
      </Suspense>
    </main>
  );
}