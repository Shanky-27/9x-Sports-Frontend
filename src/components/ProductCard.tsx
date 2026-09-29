"use client";

import Image from "next/image";

export default function ProductCard({ product }: any) {
  return (
    <div className="group bg-[#090d14]">

      <div className="relative overflow-hidden">

        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={600}
          className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <button className="absolute bottom-4 left-4 right-4 translate-y-20 bg-gradient-to-r from-blue-600 to-purple-600 py-3 uppercase transition group-hover:translate-y-0">
          Quick Add
        </button>

      </div>

      <div className="p-5">

        <p className="text-xs uppercase tracking-widest text-gray-500">
          {product.brand}
        </p>

        <h3 className="mt-2 text-2xl font-bold uppercase">
          {product.name}
        </h3>

        <div className="mt-3 flex gap-3">

          <span className="text-3xl font-black">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>

          {product.original_price && (
            <span className="text-gray-500 line-through">
              ₹{Number(product.original_price).toLocaleString("en-IN")}
            </span>
          )}

        </div>

      </div>

    </div>
  );
}
