import Contact from "@/components/Contact";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact | Pick and Grab | pick-n-grab.com",
  description: "Contact Pick and Grab. Get in touch for orders, support, or enquiries. pick-n-grab.com",
};

const ContactPage = () => {
  return (
    <main>
      <Contact />
    </main>
  );
};

export default ContactPage;
