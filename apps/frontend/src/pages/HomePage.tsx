import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { NavigationDrawer } from '../components/layout/NavigationDrawer';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { SelectedProjectsSection } from '../components/home/SelectedProjectsSection';
import { WorksOverviewSection } from '../components/home/WorksOverviewSection';
import { ChatSection } from '../components/home/ChatSection';
import { DinoRunnerSection } from '../components/home/DinoRunnerSection';

export const HomePage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-container">
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <SelectedProjectsSection />
        <WorksOverviewSection />
        <ChatSection />
        <DinoRunnerSection />
      </main>
      <Footer />
      <NavigationDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
};
