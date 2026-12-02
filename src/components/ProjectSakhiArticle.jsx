/**
 * ProjectSakhiArticle.jsx
 *
 * SEO Title:   Project Sakhi: Menstrual Hygiene Initiative | Sahay Foundation
 * Meta Desc:   Learn about Project Sakhi, a Sahay Foundation initiative that reached
 *              50+ girls with menstrual hygiene kits through collaborative community support.
 * Slug:        /blog/project-sakhi-menstrual-hygiene-initiative
 * Primary KW:  Project Sakhi
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Users, Package, TrendingUp } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import ScrollProgress from './ScrollProgress.jsx';

// ── SEO helpers ─────────────────────────────────────────────────────────────

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function setOgMeta(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) { el = document.createElement('link'); el.rel = rel; document.head.appendChild(el); }
  el.href = href;
}

// ── At-a-Glance data ────────────────────────────────────────────────────────

const GLANCE = [
  { icon: Heart,     label: 'Initiative',              value: 'Project Sakhi' },
  { icon: Users,     label: 'Led by',                  value: 'Sahay Foundation' },
  { icon: Users,     label: 'Reach',                   value: '50+ girls' },
  { icon: Package,   label: 'Support provided',         value: 'Menstrual hygiene kits' },
  { icon: TrendingUp, label: 'Belvo Ventures Group',   value: '70% of project financial support' },
  { icon: Heart,     label: 'Individual donors & supporting founders', value: '30% of project financial support' },
];

// ── Component ────────────────────────────────────────────────────────────────

export default function ProjectSakhiArticle({ content, language, setLanguage }) {
  // ── Page-level SEO (SPA approach: mutate <head> on mount, restore on unmount) ──
  useEffect(() => {
    const prevTitle = document.title;
    const prevDesc  = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    const prevOgTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') ?? '';
    const prevOgDesc  = document.querySelector('meta[property="og:description"]')?.getAttribute('content') ?? '';
    const prevCanon   = document.querySelector('link[rel="canonical"]')?.href ?? '';

    document.title = 'Project Sakhi: Menstrual Hygiene Initiative | Sahay Foundation';

    setMeta('description',
      'Learn about Project Sakhi, a Sahay Foundation initiative that reached 50+ girls with menstrual hygiene kits through collaborative community support.');
    setMeta('keywords',
      'Project Sakhi, Sahay Foundation Project Sakhi, menstrual hygiene initiative, menstrual hygiene kits, community development initiative, social impact initiative');

    setOgMeta('og:title',       'Project Sakhi: Menstrual Hygiene Initiative | Sahay Foundation');
    setOgMeta('og:description', 'Learn about Project Sakhi, a Sahay Foundation initiative that reached 50+ girls with menstrual hygiene kits through collaborative community support.');
    setOgMeta('og:type',        'article');
    setOgMeta('og:url',         `${window.location.origin}/blog/project-sakhi-menstrual-hygiene-initiative`);

    setLink('canonical', `${window.location.origin}/blog/project-sakhi-menstrual-hygiene-initiative`);

    // Scroll to top on article open
    window.scrollTo(0, 0);

    return () => {
      document.title = prevTitle;
      setMeta('description', prevDesc);
      setOgMeta('og:title',       prevOgTitle);
      setOgMeta('og:description', prevOgDesc);
      setOgMeta('og:type',        'website');
      setOgMeta('og:url',         window.location.origin);
      if (prevCanon) setLink('canonical', prevCanon);
    };
  }, []);

  return (
    <div className="min-h-screen bg-ink text-cream">
      <ScrollProgress />

      {/* ── Navbar (reused from site) ── */}
      <Navbar content={content} language={language} setLanguage={setLanguage} />

      {/* ── Article hero header ── */}
      <header
        className="relative overflow-hidden bg-pine pt-32 pb-20 sm:pt-40 sm:pb-28"
        aria-label="Article header"
      >
        {/* Ambient gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 40%, rgba(217,119,6,0.14), transparent 32rem), radial-gradient(circle at 80% 10%, rgba(23,51,40,0.9), transparent 20rem)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          {/* Back link */}
          <Link
            to="/#blog"
            className="inline-flex items-center gap-2 rounded-full border border-cream/14 bg-cream/8 px-4 py-2 text-xs font-black uppercase tracking-[0.26em] text-cream/70 backdrop-blur-xl transition hover:border-cream/40 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
            aria-label="Back to journal"
          >
            <ArrowLeft className="size-3.5" />
            Journal
          </Link>

          {/* Category + date */}
          <p className="mt-7 text-xs font-black uppercase tracking-[0.34em] text-gold">
            Health Initiative · December 2026
          </p>

          {/* H1 — exact SEO heading */}
          <h1 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,5.2rem)] font-bold leading-[1.0] tracking-normal text-cream">
            Project Sakhi: Supporting Menstrual Health and Dignity for 50+ Girls
          </h1>

          {/* Lede */}
          <p className="mt-7 max-w-2xl text-lg leading-8 text-cream/72 sm:text-xl">
            Project Sakhi is a Sahay Foundation initiative providing menstrual hygiene kits to girls
            who lack access to them, made possible through collaborative community support.
          </p>

          {/* Featured image — uses an existing site image; alt clearly identifies it as illustrative */}
          <figure className="mt-12 overflow-hidden rounded-[2rem] border border-cream/10">
            <img
              src="/media/teaching.jpeg"
              alt="Project Sakhi menstrual hygiene initiative by Sahay Foundation — illustrative image of Sahay Foundation community programme"
              className="w-full object-cover"
              style={{ maxHeight: '460px', objectPosition: 'center' }}
              loading="eager"
            />
            <figcaption className="bg-cream/5 px-6 py-3 text-xs text-cream/48">
              Sahay Foundation community programme — Project Sakhi brings menstrual hygiene support to 50+ girls.
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── Article body ── */}
      <main id="article-body">
        <article
          className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"
          itemScope
          itemType="https://schema.org/Article"
        >
          {/* Schema.org microdata (hidden) */}
          <span itemProp="headline" className="sr-only">
            Project Sakhi: Supporting Menstrual Health and Dignity for 50+ Girls
          </span>
          <span itemProp="author" itemScope itemType="https://schema.org/Organization">
            <span itemProp="name" className="sr-only">Sahay Foundation</span>
          </span>

          {/* ── At a Glance ─────────────────────────────────────────────── */}
          <aside
            className="mb-16 rounded-[2rem] border border-cream/10 bg-pine/60 p-7 sm:p-9 backdrop-blur-xl"
            aria-label="Project Sakhi at a Glance"
          >
            <p className="mb-6 text-xs font-black uppercase tracking-[0.34em] text-gold">
              Project Sakhi at a Glance
            </p>
            <dl className="grid gap-5 sm:grid-cols-2">
              {GLANCE.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-[1.25rem] border border-cream/8 bg-cream/5 p-5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-ember/30 bg-ember/10 text-ember">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-black uppercase tracking-[0.24em] text-cream/55">
                      {label}
                    </dt>
                    <dd className="mt-1 font-display text-xl font-bold leading-snug text-cream sm:text-2xl">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>

          {/* ── Prose sections ───────────────────────────────────────────── */}
          <div className="prose-article space-y-14">

            {/* H2 1 */}
            <section aria-labelledby="about-project-sakhi">
              <h2
                id="about-project-sakhi"
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight tracking-normal text-cream"
              >
                About Project Sakhi
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-cream/75 sm:text-lg">
                <p>
                  Project Sakhi is an initiative led by{' '}
                  <a href="/#mission" className="font-semibold text-gold underline underline-offset-4 hover:text-ember transition-colors">
                    Sahay Foundation
                  </a>{' '}
                  focused on menstrual hygiene for girls. The initiative addresses a gap that many
                  communities face: access to basic menstrual hygiene products and the knowledge to
                  use them with confidence and dignity.
                </p>
                <p>
                  Sahay Foundation has built its programmes on the principle that support should
                  never make a person feel small. Project Sakhi embodies that principle by meeting
                  girls where they are, providing practical support without stigma, and treating
                  menstrual health as a natural part of holistic community care.
                </p>
              </div>
            </section>

            {/* Divider */}
            <hr className="border-cream/10" />

            {/* H2 2 */}
            <section aria-labelledby="reaching-50-girls">
              <h2
                id="reaching-50-girls"
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight tracking-normal text-cream"
              >
                Reaching 50+ Girls Through Menstrual Hygiene Kits
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-cream/75 sm:text-lg">
                <p>
                  Through Project Sakhi, Sahay Foundation reached more than 50 girls with menstrual
                  hygiene kits. Each kit was distributed as a direct, practical form of support
                  recognising that access to hygiene products is foundational to a girl's
                  participation in daily life — including education.
                </p>
                <p>
                  Sahay Foundation's{' '}
                  <a href="/#programs" className="font-semibold text-gold underline underline-offset-4 hover:text-ember transition-colors">
                    health programmes
                  </a>{' '}
                  are built around the belief that care which arrives before a crisis becomes
                  permanent makes a lasting difference. Project Sakhi reflects that philosophy at a
                  direct, community level.
                </p>
              </div>

              {/* Stat callout */}
              <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-[1.75rem] border border-ember/25 bg-ember/8 p-7">
                  <p className="font-display text-6xl font-bold leading-none text-ember sm:text-7xl">
                    50+
                  </p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.24em] text-cream/60">
                    Girls reached
                  </p>
                  <p className="mt-2 text-sm leading-6 text-cream/55">
                    Girls who received menstrual hygiene kits through Project Sakhi.
                  </p>
                </div>
                <div className="rounded-[1.75rem] border border-gold/25 bg-gold/8 p-7">
                  <p className="font-display text-5xl font-bold leading-none text-gold sm:text-6xl">
                    Kits
                  </p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.24em] text-cream/60">
                    Support provided
                  </p>
                  <p className="mt-2 text-sm leading-6 text-cream/55">
                    Menstrual hygiene kits distributed as direct, dignity-led support.
                  </p>
                </div>
              </div>
            </section>

            {/* Divider */}
            <hr className="border-cream/10" />

            {/* H2 3 */}
            <section aria-labelledby="community-contributions">
              <h2
                id="community-contributions"
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight tracking-normal text-cream"
              >
                Supporting Project Sakhi Through Community Contributions
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-cream/75 sm:text-lg">
                <p>
                  Project Sakhi was made possible through a collaborative funding model that brought
                  together institutional and individual support.
                </p>
                <p>
                  <strong className="font-bold text-cream">Belvo Ventures Group</strong> provided 70%
                  of the project's financial support, making them the primary backer of Project
                  Sakhi. Their contribution reflects a commitment to channelling business resources
                  toward direct community health outcomes.
                </p>
                <p>
                  The remaining 30% came from{' '}
                  <strong className="font-bold text-cream">individual donors and supporting founders</strong>{' '}
                  who believe in Sahay Foundation's approach to dignified, accountable community
                  support.
                </p>
              </div>

              {/* Funding breakdown */}
              <div className="mt-9 overflow-hidden rounded-[1.75rem] border border-cream/10 bg-cream/5">
                <div className="px-7 pt-7 pb-2">
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-gold">
                    Project Sakhi — Funding Breakdown
                  </p>
                </div>
                <div className="space-y-5 px-7 pb-8 pt-5">
                  {/* Belvo Ventures Group — 70% */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm font-semibold text-cream">
                      <span>Belvo Ventures Group</span>
                      <span className="font-black text-ember">70%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-cream/10">
                      <div
                        className="h-full rounded-full bg-ember"
                        style={{ width: '70%' }}
                        role="presentation"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  {/* Individual donors — 30% */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm font-semibold text-cream">
                      <span>Individual donors &amp; supporting founders</span>
                      <span className="font-black text-gold">30%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-cream/10">
                      <div
                        className="h-full rounded-full bg-gold"
                        style={{ width: '30%' }}
                        role="presentation"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Divider */}
            <hr className="border-cream/10" />

            {/* H2 4 */}
            <section aria-labelledby="meaningful-social-impact">
              <h2
                id="meaningful-social-impact"
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight tracking-normal text-cream"
              >
                Building Meaningful Social Impact
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-cream/75 sm:text-lg">
                <p>
                  Social impact initiatives are most meaningful when they are specific, verifiable,
                  and rooted in genuine community need. Project Sakhi meets those standards: a
                  defined beneficiary group, a concrete form of support, and transparent funding
                  that donors and partners can follow.
                </p>
                <p>
                  Sahay Foundation tracks outcomes across its{' '}
                  <a href="/#impact" className="font-semibold text-gold underline underline-offset-4 hover:text-ember transition-colors">
                    health and community programmes
                  </a>{' '}
                  to ensure that compassion turns into accountable progress. Project Sakhi is part
                  of a broader health portfolio that includes mobile health camps, nutrition
                  support, and referral networks — all built with dignity at the centre.
                </p>
                <p>
                  The involvement of Belvo Ventures Group as the majority funder, alongside
                  individual donors and supporting founders, demonstrates that addressing menstrual
                  health requires both institutional commitment and personal investment from people
                  who care about equitable community outcomes.
                </p>
              </div>
            </section>

            {/* Divider */}
            <hr className="border-cream/10" />

            {/* H2 5 */}
            <section aria-labelledby="looking-ahead">
              <h2
                id="looking-ahead"
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight tracking-normal text-cream"
              >
                Looking Ahead
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-cream/75 sm:text-lg">
                <p>
                  Project Sakhi demonstrates that targeted, dignity-led initiatives can make a real
                  difference in the lives of girls when the right partners come together.
                </p>
                <p>
                  Sahay Foundation continues to build programmes that address the conditions which
                  hold communities back — not through transactions, but through presence and trust.
                  Project Sakhi is one expression of that commitment, and its success points toward
                  the potential for continued, collaborative investment in menstrual health as a
                  community priority.
                </p>
                <p>
                  If you would like to support Sahay Foundation's health initiatives or{' '}
                  <a href="/#volunteer" className="font-semibold text-gold underline underline-offset-4 hover:text-ember transition-colors">
                    volunteer your time
                  </a>
                  , there are meaningful ways to contribute.
                </p>
              </div>
            </section>

          </div>

          {/* ── CTA ─────────────────────────────────────────────────────── */}
          <aside
            className="mt-20 overflow-hidden rounded-[2rem] border border-ember/20 bg-pine/60 px-7 py-10 backdrop-blur-xl sm:px-12 sm:py-14"
            aria-label="Support Sahay Foundation"
          >
            <p className="text-xs font-black uppercase tracking-[0.34em] text-gold">
              Make a difference
            </p>
            <p className="mt-4 font-display text-[clamp(2rem,4.5vw,4rem)] font-bold leading-tight tracking-normal text-cream">
              Support Sahay Foundation's health initiatives.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-cream/70 sm:text-lg">
              Every contribution — large or small — helps Sahay Foundation deliver more
              programmes like Project Sakhi to girls and families who need them.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <MagneticButton href="/#donate">
                Donate now
              </MagneticButton>
              <MagneticButton href="/#volunteer" variant="secondary">
                Volunteer
              </MagneticButton>
            </div>
          </aside>
        </article>
      </main>

      {/* ── Footer (reused from site) ── */}
      <Footer content={content} />
    </div>
  );
}
