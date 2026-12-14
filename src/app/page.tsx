import type { Metadata } from 'next';
import ContentLink from '@/components/content-link';
import Footer from '@/components/layout/footer';
import Shell from '@/components/layout/shell';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Kunjan Dhungana',
  description:
    'Software engineer from Nepal. I build open-source software, developer tools, and JavaScript runtimes.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <Shell title="Kunjan Dhungana">
        <div className="space-y-8 text-sm leading-7 text-neutral-400">
          <p>
            I&apos;m a self-taught software engineer from Nepal and a co-founder
            of <ContentLink url="https://neplextech.com" name="Neplex" />. Most
            of my code these days is written in TypeScript or Rust.
          </p>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-neutral-100">Work</h2>

            <p>
              I like building developer tools and figuring out how the tools
              I use every day actually work. Open source is a big part of that.
            </p>

            <p>
              I&apos;m currently working on{' '}
              <ContentLink url="https://github.com/tukijs/tuki" name="Tuki" />, a
              JavaScript and TypeScript runtime built with Rust and Ladybird&apos;s
              LibJS engine. I&apos;ve also worked on{' '}
              <ContentLink url="https://yasumu.dev" name="Yasumu" /> and a number
              of other open-source projects.
            </p>

            <p>
              There&apos;s a longer list of things I&apos;ve built on my{' '}
              <ContentLink url="/projects" name="projects page" />.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-neutral-100">
              Outside software
            </h2>

            <p>
              Outside of coding, I&apos;m slowly learning to play the piano.
            </p>
            <p>
              I take photos sometimes and post them in my{' '}
              <ContentLink url="/gallery" name="gallery" />. I also{' '}
              <ContentLink url="/blogs" name="write" /> about software and
              whatever else I find interesting.
            </p>
          </section>

          <section className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-lg">
                <h2 className="font-medium text-neutral-100">Work with me</h2>

                <p className="mt-0.5 text-xs leading-5 text-neutral-400">
                  If you have a project you&apos;d like to work on together,
                  feel free to book a call.
                </p>
              </div>

              <a
                href="https://cal.com/twlite"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-md bg-neutral-100 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                Book a call
              </a>
            </div>
          </section>
        </div>
      </Shell>

      <Footer />
    </>
  );
}
