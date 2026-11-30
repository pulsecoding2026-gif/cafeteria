import { ThemeProvider } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Menu from "@/components/Menu";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-paper font-sans text-ink transition-colors duration-200">
        <Navbar />
        <main>
          <Hero />
          <Sobre />
          <Menu />
          <Location />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
