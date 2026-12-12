import React from 'react';
import { Header } from '@/components/layout/Header';
import { PremiumHeroIcon } from '@/components/ui/PremiumHeroIcon';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { ToolIcon } from '@/components/tools/ToolIcon';
import { registry } from '@/registry';
import { Shuffle } from 'lucide-react';
import { buildMetadata } from '@/lib/seo/metadata';

const seo = {
  title: "Random Generators & Pickers | Singulariti",
  description: "Free online random tools. Use our wheel spinner, random number generator, and dice roller entirely in your browser.",
  path: "/random",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Random Generators & Pickers | Singulariti",
    description: "Free online random tools. Use our wheel spinner, random number generator, and dice roller entirely in your browser.",
    url: "https://www.singulariti.in/random",
    type: "website" as const,
    image: "https://www.singulariti.in/og/random.png",
  },
  twitter: {
    title: "Random Generators & Pickers | Singulariti",
    description: "Free online random tools. Use our wheel spinner, random number generator, and dice roller entirely in your browser.",
    image: "https://www.singulariti.in/og/random.png",
  }
};

export const metadata = buildMetadata({
  title: seo.title,
  description: seo.description,
  canonical: `https://www.singulariti.in${seo.path}`,
  robots: seo.robots,
  openGraph: seo.openGraph,
  twitter: seo.twitter,
});

export default function RandomCategoryPage() {
  const category = registry.categories.find(c => c.id === 'random');

  if (!category) return null;

  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col items-center pt-24 pb-12">
        {/* Category Hero */}
        <section className="container mx-auto px-4 max-w-5xl mb-12 text-center animate-in fade-in duration-300">
          <PremiumHeroIcon icon={<Shuffle />} />
          <h1 className="font-display font-bold text-4xl md:text-5xl text-ink mb-4">
            Random Tools
          </h1>
          <p className="font-sans text-base md:text-lg text-slate max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        </section>

        {/* Collections */}
        <section className="container mx-auto px-4 max-w-7xl">
          {category.collections.map((collection) => (
            <div key={collection.id} className="mb-16">
              <div className="mb-6 pb-3 border-b border-border">
                <h2 className="font-display font-bold text-2xl text-ink mb-1">
                  {collection.name}
                </h2>
                <p className="font-sans text-[13px] text-slate">
                  {collection.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {collection.tools.map((tool) => (
                  <Card 
                    key={tool.id}
                    title={tool.name}
                    description={tool.description}
                    href={tool.path}
                    icon={<ToolIcon toolId={tool.id} fallback={<Shuffle className="w-6 h-6" />} />}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="container mx-auto px-4 max-w-4xl mt-8">
          <div className="bg-surface border border-border rounded-2xl p-6 md:p-8 space-y-3 font-sans">
            <h2 className="font-display font-bold text-2xl text-ink">
              Fair &amp; Unbiased Client-Side Randomness
            </h2>
            <p className="text-sm text-slate leading-relaxed">
              Singulariti&apos;s randomizers—including our Prize Wheel Spinner, Random Number Generator, Tabletop Dice Roller, and Coin Flipper—execute completely inside your browser tab without server-side bias, tracking, or saved history. Use them cleanly for classroom raffles, tabletop gaming, team selection, or quick tie-breakers across desktop and mobile screens.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
