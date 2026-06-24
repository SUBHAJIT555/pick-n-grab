import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist | Pick and Grab | pick-n-grab.com",
  description: "Your wishlist at Pick and Grab. Save items and shop later at pick-n-grab.com",
};

const WishlistPage = () => {
  return (
    <main>
      <Wishlist />
    </main>
  );
};

export default WishlistPage;
