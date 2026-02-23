import PrivacyPolicy from "@/components/PrivacyPolicy";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy | Pick And Grab | pick-n-grab.com",
  description: "Privacy Policy for Pick And Grab. How we collect, use, and protect your data. pick-n-grab.com",
};

const PrivacyPolicyPage = () => {
  return (
    <main>
      <PrivacyPolicy />
    </main>
  );
};

export default PrivacyPolicyPage;
