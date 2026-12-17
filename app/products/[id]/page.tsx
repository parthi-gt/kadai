import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

async function ProductDetail({ params }: Props) {
  await connection();
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isInteger(productId)) notFound();

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) notFound();

  return (
    <>
      <h1>{product.name}</h1>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <strong>
        {(product.price / 100).toLocaleString("en-IN", { style: "currency", currency: "INR" })}
      </strong>
      <p>In stock: {product.stock}</p>
    </>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      <Link href="/">← Back to products</Link>
      <Suspense fallback={<p>Loading...</p>}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}