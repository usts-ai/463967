import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import StatsCounter from '../components/StatsCounter';
import ServerPerformance from '../components/ServerPerformance';
import GameModes from '../components/GameModes';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import ServerUpdates from '../components/ServerUpdates';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="bg-[#0d1117] text-white min-h-screen overflow-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <StatsCounter />
        <GameModes />
        <ServerPerformance />
        <Team />
        <Testimonials />
        <ServerUpdates />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
