import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhoWeAre from "@/components/sections/WhoWeAre";
import Solutions from "@/components/sections/Solutions";
import Media from "@/components/sections/Media";
import Clients from "@/components/sections/Clients";
import Coverage from "@/components/sections/Coverage";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <TopBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <WhoWeAre />
        <Solutions />
        <Media />
        <Clients />
        <Coverage />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
