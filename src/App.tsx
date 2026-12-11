<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
=======
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
>>>>>>> 5bdf634229545213c7c1498c2adb5771b4395ab0
import { Navbar } from './components/Navbar';
import { QrGenerator } from './components/QrGenerator';
import { HowItWorks } from './components/HowItWorks';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
<<<<<<< HEAD
import { ContentPage } from './components/ContentPage';
import { PageId } from './types';

const pageTitles: Record<string, string> = {
  about: 'About QuickQR', contact: 'Contact QuickQR', 'privacy-policy': 'Privacy Policy',
  terms: 'Terms of Use', 'how-qr-codes-work': 'How QR Codes Work',
  'create-a-qr-code': 'How to Create a QR Code', 'qr-code-best-practices': 'QR Code Best Practices',
};
const getSlug = () => window.location.pathname.replace(/^\/+|\/+$/g, '');

export default function App() {
  const [slug, setSlug] = useState(getSlug());
  useEffect(() => {
    const updateRoute = () => setSlug(getSlug());
    window.addEventListener('popstate', updateRoute);
    return () => window.removeEventListener('popstate', updateRoute);
  }, []);
  useEffect(() => {
    document.title = pageTitles[slug] ? `${pageTitles[slug]} | QuickQR` : 'QuickQR – Free QR Code Generator';
    const descriptions: Record<string, string> = {
      about: 'Learn about QuickQR, a browser-based QR code generator for links, text, Wi-Fi and contact details.',
      contact: 'Contact QuickQR with questions, feedback or support requests.',
      'privacy-policy': 'Read how QuickQR handles QR content, browser storage and third-party services.',
      terms: 'Read the terms that apply when using the QuickQR website and QR generator.',
      'how-qr-codes-work': 'Learn how QR codes encode information and how scanners read them.',
      'create-a-qr-code': 'Follow a practical guide to creating, testing and downloading a QR code.',
      'qr-code-best-practices': 'Learn how to design, print and test QR codes for reliable scanning.',
    };
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', descriptions[slug] || 'Create QR codes for URLs, text, Wi-Fi, email, phone numbers and contact cards with QuickQR.');
  }, [slug]);
  const navigate = (page: PageId) => {
    const path = page === 'privacy' ? '/privacy-policy' : page === 'terms' ? '/terms' : `/${page}`;
    window.history.pushState({}, '', path); setSlug(path.slice(1)); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const isHome = slug === '';
  return <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
    <Navbar onOpenPage={navigate} />
    <main className="flex-1">
      {isHome ? <>
        <QrGenerator />
        <HowItWorks />
        <section className="py-16 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">A practical guide to using QR codes</h2>
              <p className="mt-3 text-slate-600">A QR code is a two-dimensional barcode that can store information such as a website address, plain text, Wi-Fi connection details or contact information. A phone camera or QR scanner reads the pattern and presents the encoded information to the user.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="rounded-2xl border border-slate-200 p-6 bg-slate-50"><h3 className="font-bold text-slate-900 mb-2">Choose the right content</h3><p className="text-sm text-slate-600 leading-relaxed">Use a URL QR code when you want someone to open a webpage. Use a text code for short notes, Wi-Fi for network credentials, and contact details when sharing a vCard. Check the information carefully before generating the code.</p></article>
              <article className="rounded-2xl border border-slate-200 p-6 bg-slate-50"><h3 className="font-bold text-slate-900 mb-2">Test before sharing</h3><p className="text-sm text-slate-600 leading-relaxed">Scan the downloaded image with more than one phone or scanning app. Confirm that the destination is correct, the page loads, and the code remains readable at the size where it will be displayed or printed.</p></article>
              <article className="rounded-2xl border border-slate-200 p-6 bg-slate-50"><h3 className="font-bold text-slate-900 mb-2">Use QR codes thoughtfully</h3><p className="text-sm text-slate-600 leading-relaxed">Tell people what they will access before asking them to scan. Place codes where a phone can focus on them, keep a clear border around the pattern, and avoid covering the code with logos or decorative elements.</p></article>
            </div>
            <div className="mt-10"><h2 className="text-xl font-bold text-slate-900 mb-4">QR code learning resources</h2><div className="grid sm:grid-cols-3 gap-4">
              <a className="rounded-xl bg-blue-50 border border-blue-100 p-5 hover:border-blue-300" href="/how-qr-codes-work"><span className="font-semibold text-blue-900">How QR codes work →</span><p className="text-sm text-slate-600 mt-2">Understand the structure and scanning process.</p></a>
              <a className="rounded-xl bg-blue-50 border border-blue-100 p-5 hover:border-blue-300" href="/create-a-qr-code"><span className="font-semibold text-blue-900">How to create a QR code →</span><p className="text-sm text-slate-600 mt-2">A step-by-step guide from input to download.</p></a>
              <a className="rounded-xl bg-blue-50 border border-blue-100 p-5 hover:border-blue-300" href="/qr-code-best-practices"><span className="font-semibold text-blue-900">QR code best practices →</span><p className="text-sm text-slate-600 mt-2">Improve readability on screens and print.</p></a>
            </div></div>
          </div>
        </section>
        <FaqSection />
      </> : pageTitles[slug] ? <ContentPage slug={slug} onNavigate={navigate} /> : <section className="max-w-3xl mx-auto px-4 py-24 text-center"><h1 className="text-3xl font-bold text-slate-900">Page not found</h1><p className="mt-3 text-slate-600">The page you requested does not exist or may have moved.</p><a href="/" className="inline-flex mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white font-semibold">Return to QuickQR</a></section>}
    </main>
    <Footer onOpenPage={navigate} />
  </div>;
=======
import { AdPlaceholder } from './components/AdPlaceholder';
import { StaticPageModal } from './components/StaticPageModal';
import { PageId } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId | null>(null);

  // Sync with URL Hash for direct linking (e.g., #about, #privacy)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['about', 'contact', 'privacy', 'terms'].includes(hash)) {
        setCurrentPage(hash as PageId);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenPage = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
  };

  const handleClosePage = () => {
    setCurrentPage(null);
    if (window.location.hash && ['#about', '#contact', '#privacy', '#terms'].includes(window.location.hash)) {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Navigation */}
      <Navbar onOpenPage={handleOpenPage} />

      {/* Top Banner Advertisement Placeholder */}
      <div className="w-full bg-white border-b border-slate-100">
        <AdPlaceholder slot="leaderboard" />
      </div>

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Core QR Generator */}
        <QrGenerator />

        {/* Middle Advertisement Placeholder */}
        <div className="bg-slate-50 py-2">
          <AdPlaceholder slot="leaderboard" />
        </div>

        {/* How QR Codes Work Section */}
        <HowItWorks />

        {/* FAQ Section */}
        <FaqSection />

        {/* Bottom Pre-Footer Advertisement Placeholder */}
        <div className="bg-white py-6 border-t border-slate-200">
          <AdPlaceholder slot="leaderboard" />
        </div>
      </main>

      {/* Footer */}
      <Footer onOpenPage={handleOpenPage} />

      {/* Static Pages Modal (About, Contact, Privacy, Terms) */}
      <StaticPageModal currentPage={currentPage} onClose={handleClosePage} />
    </div>
  );
>>>>>>> 5bdf634229545213c7c1498c2adb5771b4395ab0
}
