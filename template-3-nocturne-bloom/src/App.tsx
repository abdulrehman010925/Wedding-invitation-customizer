import { useState, useEffect } from 'react';
import { Hero } from './sections/Hero';
import { Footer } from './sections/Footer';
import { wedding } from './data/wedding';

function App() {
  // Load wedding data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('weddingData');
    if (savedData) {
      const weddingData = JSON.parse(savedData);
      // Update the wedding data object with values from localStorage
      if (weddingData.brideName) {
        wedding.couple.partner1.name = weddingData.brideName.split(' ')[0];
        wedding.couple.partner1.fullName = weddingData.brideName;
      }
      if (weddingData.groomName) {
        wedding.couple.partner2.name = weddingData.groomName.split(' ')[0];
        wedding.couple.partner2.fullName = weddingData.groomName;
      }
      if (weddingData.weddingDate) {
        wedding.date = weddingData.weddingDate;
      }
      if (weddingData.location) {
        wedding.location = weddingData.location;
      }
      if (weddingData.footerMessage) {
        wedding.footer.message = weddingData.footerMessage;
      }
    }
  }, []);

  useEffect(() => {
    // Update document title
    document.title = `${wedding.couple.partner1.name} & ${wedding.couple.partner2.name} Wedding`;
    
    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', wedding.seo.description);
    }
  }, [wedding.couple.partner1.name, wedding.couple.partner2.name]);

  return (
    <div className="min-h-screen bg-midnight-navy text-ivory">
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

export default App;