import { Category } from "@/types/category";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const SingleItem = ({ item }: { item: Category }) => {
  return (
    <Link
      href={`/shop?category=${item.slug}`}
      className="group block w-full"
    >
      {/* Image on top – inside the box only */}
      <div className="relative aspect-square w-full overflow-hidden border border-gray-3 bg-gray-2 sm:aspect-[4/5]">
        <Image
          src={item.img}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
        />
      </div>
      {/* Text below – outside the box */}
      <h3 className="mt-3 text-center font-semibold text-dark transition-colors group-hover:text-[var(--color-primary)]">
        {item.title}
      </h3>
    </Link>
  );
};

export default SingleItem;
