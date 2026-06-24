import About from "@/components/About";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "About Us | Pick and Grab | pick-n-grab.com",
  description: "Learn about Pick and Grab — everyday essentials, our story, and commitment to honest pricing. pick-n-grab.com",
};

const AboutPage = () => {
  return (
    <main>
      <About />
    </main >
  );
};

export default AboutPage;
