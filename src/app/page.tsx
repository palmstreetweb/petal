import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Letter from "@/components/Letter";
import Services from "@/components/Services";
import Season from "@/components/Season";
import Portfolio from "@/components/Portfolio";
import Hands from "@/components/Hands";
import Inquire from "@/components/Inquire";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Letter />
        <Services />
        <Season />
        <Portfolio />
        <Hands />
        <Inquire />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
