import React, { useState } from 'react';
import { ArrowUpRight, Newspaper } from 'lucide-react';
import {
  CURRENT_AFFAIRS_ARTICLES,
  CURRENT_AFFAIRS_CATEGORIES,
  CURRENT_AFFAIRS_NOTICE,
} from '../data/currentAffairsArticles';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';

export function CurrentAffairsChronicle() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [activeArticle, setActiveArticle] = useState(null);

  const visibleArticles =
    selectedCategory === 'All Articles'
      ? CURRENT_AFFAIRS_ARTICLES
      : CURRENT_AFFAIRS_ARTICLES.filter((a) => a.category === selectedCategory);

  const featuredArticle = visibleArticles[0];
  const supportingArticles = visibleArticles.slice(1);

  return (
    <section
      id="current-affairs"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="The LEO Current Affairs Chronicle"
    >
      <div className="leo-container">
        <div className="chronicle-masthead flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-reference text-xs uppercase tracking-[0.2em] text-[#8D592C]">
              The LEO Current Affairs Chronicle
            </p>
            <p className="font-editorial text-lg font-bold text-[#103E46]">
              Educational Public Affairs &amp; Governance Digest
            </p>
          </div>
          <span className="demo-badge">
            <Newspaper className="w-3.5 h-3.5 text-[#557764]" aria-hidden="true" />
            Evergreen Educational Articles — Demo
          </span>
        </div>

        <div data-aos="fade-up">
          <SectionHeading
            label="08 / READ. UNDERSTAND. ANALYSE."
            heading="Go Beyond the Headlines."
            description="Current-affairs preparation involves understanding context, evaluating sources and exploring relationships between public issues and foundational academic subjects."
          />
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-8 flex flex-wrap gap-2 pb-6 border-b border-[#D8D9D0]"
          role="tablist"
          aria-label="Filter current affairs educational articles"
        >
          {CURRENT_AFFAIRS_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[#557764] text-white border-[#557764]'
                    : 'bg-[#F8F5ED] text-[#303B3D] border-[#D8D9D0] hover:border-[#557764]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Newspaper Spread Composition */}
        {featuredArticle && (
          <div className="mt-10 chronicle-grid">
            {/* Dominant Featured Article */}
            <article
              data-aos="fade-up"
              className="bg-[#F8F5ED] border border-[#D8D9D0] rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  aspectRatio="16 / 10"
                />
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-reference text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#E6EFE9] text-[#3A5847] border border-[#557764]/40">
                      {featuredArticle.category}
                    </span>
                    <span className="font-reference text-xs text-[#8D592C]">
                      Article {featuredArticle.number} • {featuredArticle.readingTime}
                    </span>
                  </div>

                  <h3 className="secondary-heading font-bold text-[#20282A]">
                    {featuredArticle.title}
                  </h3>

                  <p className="editorial-dropcap text-base text-[#303B3D] leading-relaxed">
                    {featuredArticle.summary} {featuredArticle.content[0]}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex items-center justify-between gap-4 border-t border-[#D8D9D0] pt-4">
                <span className="font-reference text-xs text-[#5D6B6E]">
                  Linked Domain: {featuredArticle.subjectLink}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="editorial-link text-sm text-[#103E46] cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Supporting Two-Column / Vertical Article Directory */}
            <div className="chronicle-column-divider space-y-5">
              {supportingArticles.length === 0 ? (
                <p className="text-sm text-[#5D6B6E]">
                  Showing the featured article for {selectedCategory}. Select &ldquo;All Articles&rdquo; to read all eight demonstrations.
                </p>
              ) : (
                supportingArticles.map((art) => (
                  <article
                    key={art.id}
                    className="pb-5 border-b border-[#D8D9D0] last:border-b-0 flex flex-col sm:flex-row gap-4 items-start"
                  >
                    <div className="w-full sm:w-28 shrink-0">
                      <ImageWithFallback
                        src={art.image}
                        alt={art.imageAlt}
                        aspectRatio="4 / 3"
                        containerClassName="rounded border border-[#D8D9D0]"
                      />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-reference text-[10px] uppercase tracking-wider text-[#3A5847] font-semibold">
                          {art.category}
                        </span>
                        <span className="font-reference text-[10px] text-[#8D592C]">
                          #{art.number}
                        </span>
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-[#20282A] leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-sm text-[#303B3D] leading-relaxed">{art.summary}</p>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(art)}
                        className="editorial-link text-xs text-[#103E46] pt-1 cursor-pointer"
                      >
                        <span>Open Reading View</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        <DemoNotice className="mt-10">{CURRENT_AFFAIRS_NOTICE}</DemoNotice>
      </div>

      {/* Static Article Reading Dialog (180–250 words original educational essay) */}
      <InformationDialog
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        eyebrow={activeArticle ? `${activeArticle.category} • Evergreen Educational Demonstration` : ''}
        title={activeArticle?.title || ''}
      >
        {activeArticle && (
          <article className="space-y-5">
            <ImageWithFallback
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              aspectRatio="16 / 9"
              containerClassName="rounded border border-[#D8D9D0]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-reference text-[#8D592C] border-b border-[#D8D9D0] pb-3">
              <span>Subject Connection: {activeArticle.subjectLink}</span>
              <span>{activeArticle.readingTime}</span>
            </div>
            <div className="space-y-4 text-base text-[#20282A] leading-relaxed">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <DemoNotice>{CURRENT_AFFAIRS_NOTICE}</DemoNotice>
          </article>
        )}
      </InformationDialog>
    </section>
  );
}

export default CurrentAffairsChronicle;
