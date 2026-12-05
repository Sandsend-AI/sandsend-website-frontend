import { ContactCardProvider } from "@/components/contact/ContactCard";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Closing } from "@/components/sections/Closing";
import { Hero } from "@/components/sections/Hero";
import { Practices } from "@/components/sections/Practices";
import { Sectors } from "@/components/sections/Sectors";
import { Stack } from "@/components/sections/Stack";
import { Ticker } from "@/components/sections/Ticker";
export function HomePage() {
  return (
    <ContactCardProvider>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Sectors />
        <Practices />
        <Stack />
        <Closing />
      </main>
      <Footer />
    </ContactCardProvider>
  );
}
