import FAQs from "@/components/FAQs";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "FAQs | Pick and Grab | pick-n-grab.com",
  description: "Frequently asked questions about Pick and Grab — shipping, returns, payments, and more. pick-n-grab.com",
};

const FAQsPage = () => {
  return (
    <main>
      <FAQs />
    </main>
  );
};

export default FAQsPage;
