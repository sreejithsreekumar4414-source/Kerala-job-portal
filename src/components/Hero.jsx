// Hero Component
// Day 10 Final Project - Sreejith Sreekumar

import { APP_TAGLINE } from '../constants/constants';

function Hero() {
  return (
    <div className="hero">
      <h1>{APP_TAGLINE} 🌴</h1>
      <p>Connecting Kerala's talent with top companies</p>
      <p className="hero-stats">12 Jobs • 8 Companies • 4 Cities</p>
    </div>
  );
}

export default Hero;
