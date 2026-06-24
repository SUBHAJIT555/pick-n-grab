import React from "react";
import Cart from "@/components/Cart";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Cart | Pick and Grab | pick-n-grab.com",
  description: "Your shopping cart at Pick and Grab. Review items and checkout at pick-n-grab.com",
};

const CartPage = () => {
  return (
    <>
      <Cart />
    </>
  );
};

export default CartPage;
