import CookiePolicy from "@/components/CookiePolicy";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Pick And Grab | pick-n-grab.com",
  description: "Cookie Policy for Pick And Grab — how we use cookies and similar technologies. pick-n-grab.com",
};

const CookiePolicyPage = () => {
  return (
    <main>
      <CookiePolicy />
    </main>
  );
};

export default CookiePolicyPage;
