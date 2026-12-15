import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/hero/Hero';
import FlavorsSection from '@/components/sections/FlavorsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import AboutSection from '@/components/sections/AboutSection';
import ClosingCta from '@/components/sections/ClosingCta';
import FlavorDialog from '@/components/modals/FlavorDialog';
import CartDialog from '@/components/modals/CartDialog';
import SignInDialog from '@/components/modals/SignInDialog';
import { useCart } from '@/hooks/useCart';
import { useHeroScroll } from '@/hooks/useHeroScroll';

export default function App() {
  const [activeFlavor, setActiveFlavor] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  const { heroStep, heroTrackRef, scrollProgressRef, progressBarRef } = useHeroScroll();
  const { items, itemCount, subtotal, addItem, changeQuantity } = useCart();

  const handleAddToCart = (flavor) => {
    addItem(flavor);
    setActiveFlavor(null);
    setShowCart(true);
  };

  return (
    <>
      <Navbar
        cartCount={itemCount}
        onCart={() => setShowCart(true)}
        onSignIn={() => setShowSignIn(true)}
      />
      <main>
        <Hero
          trackRef={heroTrackRef}
          scrollProgressRef={scrollProgressRef}
          progressBarRef={progressBarRef}
          heroStep={heroStep}
        />
        <FlavorsSection onDetails={setActiveFlavor} />
        <ExperienceSection />
        <AboutSection />
        <ClosingCta />
      </main>
      <Footer onSignIn={() => setShowSignIn(true)} />
      {activeFlavor && (
        <FlavorDialog
          flavor={activeFlavor}
          onClose={() => setActiveFlavor(null)}
          onAdd={handleAddToCart}
        />
      )}
      {showCart && (
        <CartDialog
          items={items}
          subtotal={subtotal}
          onClose={() => setShowCart(false)}
          onChange={changeQuantity}
        />
      )}
      {showSignIn && <SignInDialog onClose={() => setShowSignIn(false)} />}
    </>
  );
}
