import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/home/Hero";
import { CalculatorSection } from "./components/calculator/CalculatorSection";
import { SystemsComparison } from "./components/sections/SystemsComparison";
import { FAQSection } from "./components/sections/FAQSection";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <Hero />
        <CalculatorSection />
        <SystemsComparison />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
