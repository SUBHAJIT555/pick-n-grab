import About from "@/components/About";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "About Us | Pick And Grab | pick-n-grab.com",
  description: "Learn about Pick And Grab — everyday essentials, our story, and commitment to honest pricing. pick-n-grab.com",
};

const AboutPage = () => {
  return (
    <main>
      <About />
    </main >
  );
};

export default AboutPage;
