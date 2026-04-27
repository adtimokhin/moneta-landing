import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Advantages } from './components/Advantages';
import { Features } from './components/Features';
import { ClosingCTA } from './components/ClosingCTA';
import { Footer } from './components/Footer';
export function App() {
  // Site data
  const siteData = {
    hero: {
      title: 'Unlocking A $3.4T Market By Integrating AI Into The Commodity Financing.',
      subtitle: 'Global commodity trading moves $10 trillion annually, and SME traders account for ~34% of that volume. A $2.5T financing gap leaves them underserved\u2014Moneta Financial changes that.',
      cta_text: 'Book a Demo Call \u2192',
      cta_link: 'https://calendly.com/adtimokhin/bunkering-brokering-intro-call'
    },
    advantages: {
      section_title: 'Our Solution',
      items: [{
        title: 'Document Intelligence Layer',
        description: 'AI extracts structured data across documents, cross-referencing information to flag inconsistencies.'
      }, {
        title: 'Jurisdiction Intelligence Agent',
        description: 'AI verifies parties through multiple company registries, like SEC EDGAR and ACRA, resolving shell entity networks.'
      }, {
        title: 'Physical Shipment Verifier',
        description: 'Using computer vision, port-deployed cameras check that the ship weights as much as it claims to.'
      }, {
        title: 'Fractional Participation',
        description: 'This would allow investors to buy shares of receivables, at a minimum price of $100K, rather than whole receivables (costing up to $100M).'
      }, {
        title: 'Built-In Hedge',
        description: 'Investors can diversify across geographies and commodities, hedging against concentrated risk.'
      }, {
        title: 'Transparency',
        description: 'Every receivable in the pool is AI-verified and traceable, giving investors more confidence in the asset.'
      }]
    },
    features: {
      section_title: 'Investment Opportunity',
      items: [{
        title: 'Short Duration',
        description: 'Maturity of 30-90 days, allowing for multiple investments, annually.'
      }, {
        title: 'Uncorrelated Assets',
        description: 'Trade receivables are spread across geographies, sectors, and counterparties. Each is tied to its own trade, so returns don\'t move with markets, or with each other.'
      }, {
        title: 'Stable Yield',
        description: 'Receivables yield a stable ~8-12% return to investors.'
      }]
    },
    closing_cta: {
      title: 'A $10 trillion industry runs on potholes. We\'re filling the one that leaves 30% of the market unfinanced.',
      subtitle: 'SME commodity traders get the liquidity they need to grow. Accredited investors get access to stable, uncorrelated yields of 8-12%. Moneta Financial makes both possible.',
      cta_text: 'Book a Demo Call \u2192',
      cta_link: 'https://calendly.com/adtimokhin/bunkering-brokering-intro-call'
    }
  };
  return <div className="min-h-screen w-full bg-dark-400 text-light-300">
      <Header />
      <Hero title={siteData.hero.title} subtitle={siteData.hero.subtitle} ctaText={siteData.hero.cta_text} ctaLink={siteData.hero.cta_link} />
      <Advantages sectionTitle={siteData.advantages.section_title} items={siteData.advantages.items} />
      <Features sectionTitle={siteData.features.section_title} items={siteData.features.items} />
      <ClosingCTA title={siteData.closing_cta.title} subtitle={siteData.closing_cta.subtitle} ctaText={siteData.closing_cta.cta_text} ctaLink={siteData.closing_cta.cta_link} />
      <Footer />
    </div>;
}
