import RefundPolicy from "@/components/RefundPolicy";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Refund Policy | Pick and Grab | pick-n-grab.com",
  description: "Refund Policy for Pick and Grab. Returns and refunds at pick-n-grab.com",
};

const RefundPolicyPage = () => {
  return (
    <main>
      <RefundPolicy />
    </main>
  );
};

export default RefundPolicyPage;
