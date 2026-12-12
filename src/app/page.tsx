import About from "@/components/About";
import Contact from "@/components/Contact";
import Engineering from "@/components/Engineering";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Engineering />
      <Contact />
    </main>
  );
}
