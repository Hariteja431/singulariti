import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { ToolIcon } from '@/components/tools/ToolIcon';
import { getCategoryById } from '@/registry';
import { buildMetadata } from '@/lib/seo/metadata';
import { getPageSEO } from '@/lib/seo/pageMetadata';

// Next.js 15 page component params are generally Promises
export default async function CollectionPage(props: { params: Promise<{ collection: string }> }) {
  const params = await props.params;
  const category = getCategoryById('image');
  if (!category) return notFound();

  const collection = category.collections.find(c => c.id === params.collection);
  if (!collection) return notFound();

  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col items-center pt-16 pb-12">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 max-w-7xl mb-8">
          <nav className="flex text-[13px] font-sans text-slate">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/image" className="hover:text-ink">Image Tools</Link>
            <span className="mx-2">/</span>
            <span className="text-ink font-medium">{collection.name}</span>
          </nav>
        </div>

        {/* Collection Hero */}
        <section className="container mx-auto px-4 max-w-3xl mb-16 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-ink mb-4">
            {collection.name}
          </h1>
          <p className="font-sans text-lg text-slate">
            {collection.description}
          </p>
        </section>

        {/* Tool Grid */}
        <section className="container mx-auto px-4 max-w-7xl">
          <h2 className="sr-only">Available {collection.name} Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collection.tools.map((tool) => (
              <Card 
                key={tool.id}
                title={tool.name}
                description={tool.description}
                href={tool.path}
              />
            ))}
          </div>
        </section>

        {/* Educational Context */}
        <section className="container mx-auto px-4 max-w-4xl mt-16">
          <div className="bg-surface border border-border rounded-2xl p-6 md:p-8 space-y-4 font-sans">
            <h2 className="font-display font-bold text-2xl text-ink">
              About Browser-Native {collection.name}
            </h2>
            <p className="text-sm text-slate leading-relaxed">
              Every tool in our {collection.name.toLowerCase()} collection runs directly inside your web browser using HTML5 Canvas, Web Workers, and client-side decoders. Unlike server-side converters that require uploading private photographs or proprietary design assets to remote storage buckets, Singulariti keeps pixel buffers strictly inside volatile device memory.
            </p>
            <p className="text-sm text-slate leading-relaxed">
              Once your image finishes converting, optimizing, or inspecting, download the result straight to disk and close the tab to clear temporary memory immediately. Need deeper background on format selection? Read our <Link href="/blog/articles/web-image-formats-comparison-guide" className="text-primary hover:underline font-medium">Web Image Formats Comparison Guide</Link>.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  const category = getCategoryById('image');
  if (!category) return [];

  return category.collections.map((collection) => ({
    collection: collection.id,
  }));
}

export async function generateMetadata(props: { params: Promise<{ collection: string }> }) {
  const params = await props.params;
  const seoKey = `collection-image-${params.collection}`;
  const seo = getPageSEO(seoKey);

  if (!seo) {
    return {
      title: 'Collection Not Found',
      robots: { index: false, follow: false }
    };
  }

  return buildMetadata({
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
}
