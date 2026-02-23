import React from "react";
import Cart from "@/components/Cart";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Cart | Pick And Grab | pick-n-grab.com",
  description: "Your shopping cart at Pick And Grab. Review items and checkout at pick-n-grab.com",
};

const CartPage = () => {
  return (
    <>
      <Cart />
    </>
  );
};

export default CartPage;
