import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SignatureCoffees from '@/components/SignatureCoffees';
import CoffeeCulture from '@/components/CoffeeCulture';
import InteractiveBrewingStory from '@/components/InteractiveBrewingStory';
import CupOfTheDay from '@/components/CupOfTheDay';
import FullMenu from '@/components/FullMenu';
import OurSpace from '@/components/OurSpace';
import InstagramFeed from '@/components/InstagramFeed';
import VisitUs from '@/components/VisitUs';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-cream-100 text-espresso-900 selection:bg-espresso-900 selection:text-cream-100">
      <Header />
      <Hero />
      <FullMenu />
      <SignatureCoffees />
      <CoffeeCulture />
      <InteractiveBrewingStory />
      <CupOfTheDay />
      <OurSpace />
      <InstagramFeed />
      <VisitUs />
      <Footer />
    </main>
  );
}
