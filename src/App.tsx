import { AuthModal } from "./components/auth/AuthModal";
import { CalculatorSection } from "./components/calculator/CalculatorSection";
import { Hero } from "./components/home/Hero";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { FAQSection } from "./components/sections/FAQSection";
import { SystemsComparison } from "./components/sections/SystemsComparison";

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
      <AuthModal />
    </div>
  );
}

export default App;
