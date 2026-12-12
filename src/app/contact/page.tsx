import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from './ContactForm';
import { buildMetadata } from '@/lib/seo/metadata';
import { getPageSEO } from '@/lib/seo/pageMetadata';

const seo = getPageSEO('contact')!;
export const metadata = buildMetadata({
  title: seo.title,
  description: seo.description,
  canonical: `https://www.singulariti.in${seo.path}`,
  robots: seo.robots,
  openGraph: {
    title: seo.openGraph.title,
    description: seo.openGraph.description,
    url: seo.openGraph.url,
    type: seo.openGraph.type,
    image: seo.openGraph.image,
  },
  twitter: {
    title: seo.twitter.title,
    description: seo.twitter.description,
    image: seo.twitter.image,
  },
});

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col items-center pt-24 pb-12">
        <section className="container mx-auto px-4 max-w-3xl font-sans text-slate">
          <h1 className="font-display font-bold text-4xl text-ink mb-4">Contact Singulariti Labs</h1>
          <p className="mb-8 leading-relaxed">
            Have a technical question, bug report, privacy inquiry, or suggestion for a new browser-based tool? Reach out to the Singulariti engineering team directly via the form below, email, or our verified social channels on{' '}
            <a href="https://x.com/singulariti_in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">X (Twitter)</a>,{' '}
            <a href="https://www.instagram.com/singulariti.in?igsh=cml2ZjI3c2ZwZHdw" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Instagram</a>, and{' '}
            <a href="https://www.youtube.com/@singulariti_in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">YouTube</a>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-surface border border-border rounded-xl p-5 space-y-1.5">
              <h2 className="font-display font-bold text-sm text-ink">Bug Reports &amp; Tool Accuracy</h2>
              <p className="text-xs text-slate leading-relaxed">
                Notice an edge case with a PDF parser, image format, or calculator formula? Include your browser version and steps to reproduce so our team can inspect and fix it promptly.
              </p>
            </div>
            <div className="bg-surface border border-border rounded-xl p-5 space-y-1.5">
              <h2 className="font-display font-bold text-sm text-ink">Privacy, Copyright &amp; Legal Inquiries</h2>
              <p className="text-xs text-slate leading-relaxed">
                All tool files execute locally in browser RAM without server storage. For privacy, GDPR, DMCA, or partnership inquiries, write directly to our contact address below.
              </p>
            </div>
          </div>

          <ContactForm />
          <div className="bg-surface border border-border rounded-xl p-6 mt-10">
            <h2 className="font-display font-bold text-xl text-ink mb-4">Publisher &amp; Support Details</h2>
            <p className="mb-2 text-[15px]"><strong>Maintained By:</strong> Singulariti Labs (Hari Teja, Founder &amp; Lead Engineer)</p>
            <p className="mb-2 text-[15px]"><strong>Email:</strong> <a href="mailto:singulariti.contact@gmail.com" className="text-primary hover:underline">singulariti.contact@gmail.com</a></p>
            <p className="mb-2 text-[15px]"><strong>Address:</strong> Visakhapatnam, Andhra Pradesh 530001, India</p>
            <p className="text-[13px] text-slate mt-4">We typically respond within 24 to 48 hours on working days.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
