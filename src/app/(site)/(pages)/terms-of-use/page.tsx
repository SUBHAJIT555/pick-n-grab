import TermsOfUse from "@/components/TermsOfUse";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms of Use | Pick and Grab | pick-n-grab.com",
  description: "Terms of Use for Pick and Grab. Rules and conditions for using pick-n-grab.com",
};

const TermsOfUsePage = () => {
  return (
    <main>
      <TermsOfUse />
    </main>
  );
};

export default TermsOfUsePage;
