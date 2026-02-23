import React from "react";
import Checkout from "@/components/Checkout";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Checkout | Pick And Grab | pick-n-grab.com",
  description: "Complete your order at Pick And Grab. Secure checkout at pick-n-grab.com",
};

const CheckoutPage = () => {
  return (
    <main>
      <Checkout />
    </main>
  );
};

export default CheckoutPage;
