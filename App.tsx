import { ThemeProvider } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-stone-50 text-stone-800 transition-colors duration-200 dark:bg-stone-950 dark:text-stone-100">
        <Navbar />
        <Hero />
        <Menu />
        <Location />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
