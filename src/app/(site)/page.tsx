import Home from "@/components/Home";
import { getSiteNumber } from "@/lib/siteConfig";
import { selectProducts } from "@/lib/productSelector";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pick and Grab | Everyday Essentials — Electronics, Books, Stationery & More | pick-n-grab.com",
  description: "Pick and Grab brings you everyday essentials: electronics, books, stationery, and garments. Honest pricing, reliable delivery across India. Shop at pick-n-grab.com.",
};

export default function HomePage() {
  const siteNumber = getSiteNumber();
  const products = selectProducts(siteNumber);

  return (
    <>
      <Home products={products} />
    </>
  );
}
