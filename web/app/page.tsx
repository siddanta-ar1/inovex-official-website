import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { HeroCanvas } from "./components/hero-canvas";
import { AnimatedCounter } from "./components/animated-counter";
import { InfiniteMarquee } from "./components/infinite-marquee";
import { InteractiveCard } from "./components/interactive-card";
import { HeroHeadline } from "./components/hero-headline";

export default function Home() {
  return (
    <>
      <SiteHeader />

      {/* Hero Section with WebGL Background */}
      <section className="relative w-full overflow-hidden min-h-[80vh] flex items-center mb-section-gap">
        <HeroCanvas />
        <div className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap items-center">
            <div className="space-y-8 relative z-10">
              <div className="inline-block bg-ink-black text-paper-white font-code text-label-code px-3 py-1 brutalist-border fade-in-up">
                #TECH_LEADERS_TOMORROW
              </div>
              <HeroHeadline />
              <p className="font-body-md text-body-lg text-on-surface-variant max-w-lg fade-in-up delay-200 bg-surface/80 p-4 rounded backdrop-blur-sm">
                We bridge the gap between grassroots community initiatives and professional tech ecosystems. Learn, innovate, code, and hack your future with Inovex.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 fade-in-up delay-300 w-full sm:w-auto">
                <Link
                  href="/career"
                  className="bg-primary text-on-primary font-display text-button px-8 py-4 brutalist-shadow rounded-sm flex items-center justify-center gap-2 shimmer-btn group w-full sm:w-auto"
                >
                  Start Learning <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
                <Link
                  href="/projects"
                  className="bg-paper-white text-ink-black font-code text-label-code px-8 py-4 brutalist-border brutalist-shadow rounded-sm hover:bg-surface-container transition-colors duration-200 flex items-center justify-center gap-2 shimmer-btn w-full sm:w-auto"
                >
                  <span className="material-symbols-outlined text-[20px]">terminal</span> View Projects
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] w-full brutalist-border bg-paper-white overflow-hidden p-4 brutalist-shadow fade-in-up delay-400 interactive-card">
              <div className="absolute inset-0 opacity-10 pointer-events-none noise-bg"></div>
              <Image
                alt="A dynamic photograph in a modern light-mode style showing a diverse group of young adults engaged in a hackathon setting."
                src="/hero-hackathon.jpg"
                fill
                priority
                className="object-cover rounded-sm colorful-image transition-all duration-700 hover:scale-105"
              />
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-16 h-16 border-2 border-primary rounded-full opacity-50 animate-pulse"></div>
              <div className="absolute bottom-8 left-8 text-ink-black font-code text-xs opacity-50 rotate-90 origin-left">
                SYS.INIT(2026)
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pb-section-gap">
        {/* Core Initiatives (Bento Grid) */}
        <section className="mb-section-gap">
          <div className="flex items-center justify-between mb-12 fade-in-up">
            <h2 className="font-display text-headline-lg text-ink-black">Core Initiatives</h2>
            <div className="w-24 h-1 bg-ink-black hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Career */}
            <div className="md:col-span-8 min-h-[300px] md:min-h-[350px] bg-paper-white brutalist-border p-8 brutalist-shadow relative group overflow-hidden flex flex-col justify-between interactive-card fade-in-up delay-100 rounded-sm">
              <div className="absolute -right-12 -top-12 opacity-5 group-hover:opacity-10 transition-opacity duration-300 group-hover:rotate-12 group-hover:scale-110">
                <span className="material-symbols-outlined text-[200px]">work</span>
              </div>
              <div className="relative z-10">
                <span className="bg-primary-container text-on-primary-container font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block">PATHWAYS</span>
                <h3 className="font-display text-headline-md text-ink-black mb-2">Career Development</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">Structured mentorship and skill-building programs designed to transition passion into professional tech careers.</p>
              </div>
              <div className="flex justify-end relative z-10">
                <Link href="/career" className="w-10 h-10 rounded-full border border-ink-black flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors duration-300">
                  <span className="material-symbols-outlined">arrow_outward</span>
                </Link>
              </div>
            </div>
            {/* Research */}
            <div className="md:col-span-4 min-h-[300px] md:min-h-[350px] bg-ink-black text-paper-white brutalist-border p-8 brutalist-shadow relative group flex flex-col justify-between interactive-card fade-in-up delay-200 rounded-sm">
              <div>
                <span className="bg-tertiary text-on-tertiary font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block">LAB_01</span>
                <h3 className="font-display text-headline-md text-paper-white mb-2">Research</h3>
                <p className="font-body-md text-body-md text-outline-variant">Student-led deep dives into emerging technologies.</p>
              </div>
              <div className="flex justify-between items-end">
                <span className="material-symbols-outlined text-4xl text-primary group-hover:scale-110 transition-transform">science</span>
                <Link className="font-code text-sm hover:text-primary transition-colors hover:underline underline-offset-4" href="/research">Read Papers</Link>
              </div>
            </div>
            {/* Startups */}
            <div className="md:col-span-12 min-h-[250px] md:min-h-[300px] bg-primary text-on-primary brutalist-border p-8 brutalist-shadow relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8 interactive-card fade-in-up delay-300 rounded-sm">
              <div className="absolute inset-0 noise-bg opacity-20 pointer-events-none group-hover:opacity-30 transition-opacity"></div>
              <div className="relative z-10 max-w-2xl">
                <span className="bg-white/20 text-white font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block backdrop-blur-sm">INCUBATOR</span>
                <h3 className="font-display text-headline-md mb-2">Startup Ecosystem</h3>
                <p className="font-body-md text-body-md text-primary-fixed-dim">From ideation to MVP. We provide the resources, workspace, and network to help young founders launch their first ventures.</p>
              </div>
              <div className="relative z-10 w-full md:w-auto grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 border border-white/20 text-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                  <div className="font-display text-headline-md font-bold">12</div>
                  <div className="font-code text-xs mt-1 text-primary-fixed-dim">Ventures Launched</div>
                </div>
                <div className="bg-white/10 p-4 border border-white/20 text-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                  <div className="font-display text-headline-md font-bold">$50k+</div>
                  <div className="font-code text-xs mt-1 text-primary-fixed-dim">Funding Secured</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Research Highlights */}
        <section className="mb-section-gap">
          <div className="flex items-center justify-between mb-12 fade-in-up">
            <h2 className="font-display text-headline-lg text-ink-black">Research Highlights</h2>
            <div className="w-24 h-1 bg-ink-black hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <InteractiveCard className="bg-ink-black text-paper-white border-[3px] border-ink-black p-8 group fade-in-up delay-100 rounded-sm">
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="bg-primary-fixed text-on-primary-fixed-variant font-code text-[10px] tracking-wider px-3 py-1 rounded-sm">WHITE_PAPER</span>
                <span className="font-code text-xs text-outline-variant">2024.03.15</span>
              </div>
              <h3 className="font-display text-[28px] leading-tight text-paper-white mb-6 relative z-10">Quantum Neural Networks: A Hybrid Approach</h3>
              <div className="flex gap-2 mb-16 relative z-10">
                <span className="border border-outline-variant/30 text-outline-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">Quantum</span>
                <span className="border border-outline-variant/30 text-outline-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">AI</span>
              </div>
              <div className="flex justify-between items-end relative z-10">
                <div className="text-sm font-code text-outline-variant">
                  <span className="material-symbols-outlined text-[16px] align-middle mr-1">format_quote</span> 42 Citations
                </div>
                <button className="w-10 h-10 rounded-lg border border-paper-white flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                </button>
              </div>
            </InteractiveCard>
            <InteractiveCard className="bg-paper-white text-ink-black border-[3px] border-ink-black p-8 group fade-in-up delay-200 rounded-sm">
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="bg-primary-fixed text-on-primary-fixed-variant font-code text-[10px] tracking-wider px-3 py-1 rounded-sm">FRAMEWORK</span>
                <span className="font-code text-xs text-secondary">2024.02.28</span>
              </div>
              <h3 className="font-display text-[28px] leading-tight text-ink-black mb-6 relative z-10">Ethical AI Frameworks in Edge Computing</h3>
              <div className="flex gap-2 mb-16 relative z-10">
                <span className="border border-ink-black/20 text-secondary font-code text-[10px] px-3 py-1 rounded-full uppercase">Ethics</span>
                <span className="border border-ink-black/20 text-secondary font-code text-[10px] px-3 py-1 rounded-full uppercase">Edge</span>
              </div>
              <div className="flex justify-between items-end relative z-10">
                <div className="text-sm font-code text-secondary">
                  <span className="material-symbols-outlined text-[16px] align-middle mr-1">format_quote</span> 89 Citations
                </div>
                <button className="w-10 h-10 rounded-lg border border-ink-black flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                </button>
              </div>
            </InteractiveCard>
          </div>
        </section>

        {/* Community Impact Stats */}
        <section className="mb-section-gap w-full">
          <div className="bg-primary text-on-primary brutalist-border brutalist-shadow relative overflow-hidden p-12 lg:p-24 tech-grid fade-in-up rounded-sm">
            <div className="absolute inset-0 opacity-20 pointer-events-none noise-bg"></div>
            <div className="relative z-10">
              <h2 className="font-display text-headline-md md:text-headline-lg text-center mb-16 text-paper-white">Global Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                <div className="space-y-4">
                  <div className="font-display text-[80px] leading-none font-bold text-white tracking-tighter"><AnimatedCounter value={500} /><span className="text-primary-fixed-dim">+</span></div>
                  <div className="font-code text-sm text-primary-fixed-dim tracking-widest uppercase">Innovators Trained</div>
                </div>
                <div className="space-y-4">
                  <div className="font-display text-[80px] leading-none font-bold text-white tracking-tighter"><AnimatedCounter value={25} /><span className="text-primary-fixed-dim">+</span></div>
                  <div className="font-code text-sm text-primary-fixed-dim tracking-widest uppercase">Startups Launched</div>
                </div>
                <div className="space-y-4">
                  <div className="font-display text-[80px] leading-none font-bold text-white tracking-tighter"><AnimatedCounter value={100} /><span className="text-primary-fixed-dim">+</span></div>
                  <div className="font-code text-sm text-primary-fixed-dim tracking-widest uppercase">Research Papers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mb-section-gap">
          <div className="flex items-center justify-between mb-12 fade-in-up">
            <h2 className="font-display text-headline-lg text-ink-black">Upcoming Events</h2>
            <Link className="font-code text-sm text-primary hover:underline underline-offset-4 hidden md:block" href="/events">VIEW_ALL_EVENTS</Link>
          </div>
          <div className="space-y-4">
            {/* Event 1 */}
            <div className="bg-paper-white brutalist-border p-6 brutalist-shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-6 interactive-card fade-in-up delay-100 rounded-sm">
              <div className="flex items-center gap-6">
                <div className="bg-ink-black text-paper-white p-4 text-center min-w-[80px] brutalist-border rounded-sm">
                  <div className="font-code text-xs">OCT</div>
                  <div className="font-display text-headline-md font-bold">12</div>
                </div>
                <div>
                  <h3 className="font-display text-headline-md text-ink-black">Weekly AI Sync</h3>
                  <p className="font-body-md text-secondary mt-1 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">schedule</span> 14:00 - 15:30 EST
                    <span className="material-symbols-outlined text-[16px] ml-2">location_on</span> Virtual Lab
                  </p>
                </div>
              </div>
              <button className="bg-primary text-on-primary font-display text-button px-6 py-2 brutalist-border brutalist-shadow hover:translate-x-1 hover:-translate-y-1 transition-transform w-full md:w-auto rounded-sm shimmer-btn">
                RSVP
              </button>
            </div>
            {/* Event 2 */}
            <div className="bg-paper-white brutalist-border p-6 brutalist-shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-6 interactive-card fade-in-up delay-200 rounded-sm">
              <div className="flex items-center gap-6">
                <div className="bg-ink-black text-paper-white p-4 text-center min-w-[80px] brutalist-border rounded-sm">
                  <div className="font-code text-xs">OCT</div>
                  <div className="font-display text-headline-md font-bold">18</div>
                </div>
                <div>
                  <h3 className="font-display text-headline-md text-ink-black">Startup Pitch Day</h3>
                  <p className="font-body-md text-secondary mt-1 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">schedule</span> 09:00 - 17:00 EST
                    <span className="material-symbols-outlined text-[16px] ml-2">location_on</span> Main Campus
                  </p>
                </div>
              </div>
              <button className="bg-primary text-on-primary font-display text-button px-6 py-2 brutalist-border brutalist-shadow hover:translate-x-1 hover:-translate-y-1 transition-transform w-full md:w-auto rounded-sm shimmer-btn">
                RSVP
              </button>
            </div>
            {/* Event 3 */}
            <div className="bg-paper-white brutalist-border p-6 brutalist-shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-6 interactive-card fade-in-up delay-300 rounded-sm">
              <div className="flex items-center gap-6">
                <div className="bg-ink-black text-paper-white p-4 text-center min-w-[80px] brutalist-border rounded-sm">
                  <div className="font-code text-xs">OCT</div>
                  <div className="font-display text-headline-md font-bold">25</div>
                </div>
                <div>
                  <h3 className="font-display text-headline-md text-ink-black">Web3 Workshop</h3>
                  <p className="font-body-md text-secondary mt-1 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">schedule</span> 18:00 - 20:00 EST
                    <span className="material-symbols-outlined text-[16px] ml-2">location_on</span> Innovation Hub
                  </p>
                </div>
              </div>
              <button className="bg-paper-white text-ink-black font-display text-button px-6 py-2 brutalist-border brutalist-shadow hover:bg-surface-container transition-colors w-full md:w-auto rounded-sm shimmer-btn">
                Waitlist
              </button>
            </div>
          </div>
        </section>

        {/* Partner Showcase */}
        <section className="mb-section-gap fade-in-up">
          <div className="text-center mb-8">
            <h3 className="font-code text-sm text-secondary uppercase tracking-widest">Supported By Industry Leaders</h3>
          </div>
          <div className="opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 w-full overflow-hidden">
            <InfiniteMarquee speed={25}>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8">MistriVai</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8 italic">KrixNova</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8">QubitsForChange</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8">CodeForChange</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8 border-2 border-ink-black/80 p-2 transform -skew-x-6">BOSC</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8">CCT IT club</div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ink-black/80 px-8 underline decoration-4 decoration-primary underline-offset-8">Dream IT club</div>
            </InfiniteMarquee>
          </div>
        </section>

        {/* Voices of Innovation */}
        <section className="mb-section-gap fade-in-up delay-100">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-headline-lg text-ink-black">Voices of Innovation</h2>
            <div className="w-24 h-1 bg-ink-black hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Testimonial 1 */}
            <div className="bg-paper-white brutalist-border p-8 brutalist-shadow relative group interactive-card rounded-sm">
              <span className="material-symbols-outlined text-[48px] text-primary/20 absolute top-6 right-6">format_quote</span>
              <p className="font-body-md text-body-lg text-ink-black mb-8 relative z-10">&quot;Inovex provided the exact ecosystem I needed to scale my MVP. The mentorship was invaluable, and the community is unmatched.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-ink-black text-paper-white rounded-full flex items-center justify-center font-display font-bold">SJ</div>
                <div>
                  <h4 className="font-display text-button text-ink-black">Sarah Jenkins</h4>
                  <p className="font-code text-xs text-secondary">Startup Founder</p>
                </div>
              </div>
            </div>
            {/* Testimonial 2 */}
            <div className="bg-ink-black text-paper-white brutalist-border p-8 brutalist-shadow relative group interactive-card rounded-sm">
              <span className="material-symbols-outlined text-[48px] text-white/10 absolute top-6 right-6">format_quote</span>
              <p className="font-body-md text-body-lg text-paper-white mb-8 relative z-10">&quot;The research lab gave me access to quantum computing resources that completely transformed my thesis on neural networks.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-display font-bold">MK</div>
                <div>
                  <h4 className="font-display text-button text-paper-white">Michael Kim</h4>
                  <p className="font-code text-xs text-outline-variant">Research Student</p>
                </div>
              </div>
            </div>
            {/* Testimonial 3 */}
            <div className="bg-paper-white brutalist-border p-8 brutalist-shadow relative group interactive-card rounded-sm">
              <span className="material-symbols-outlined text-[48px] text-primary/20 absolute top-6 right-6">format_quote</span>
              <p className="font-body-md text-body-lg text-ink-black mb-8 relative z-10">&quot;Mentoring at Inovex is incredibly rewarding. The level of talent and drive in these young developers is truly inspiring.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-ink-black text-paper-white rounded-full flex items-center justify-center font-display font-bold">DR</div>
                <div>
                  <h4 className="font-display text-button text-ink-black">Dr. Alex Rivera</h4>
                  <p className="font-code text-xs text-secondary">Industry Mentor</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack & Resources */}
        <section className="mb-section-gap fade-in-up delay-200">
          <div className="bg-[#f0f4f8] border-[3px] border-ink-black shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] relative overflow-hidden p-6 md:p-12 tech-grid rounded-sm min-h-[300px] flex flex-col justify-center"
               style={{ backgroundImage: 'linear-gradient(to right, #d0d7e5 1px, transparent 1px), linear-gradient(to bottom, #d0d7e5 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            <div className="relative z-10 w-full">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
                <h2 className="font-display text-[32px] font-bold text-ink-black">Tech Stack &amp; Resources</h2>
                <span className="font-code text-[11px] text-ink-black bg-white px-3 py-1 border-[1.5px] border-ink-black uppercase tracking-widest">SYS.ENV.ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border-l border-t border-ink-black bg-white w-full">
                {/* Stack Item 1 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">code</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">Python</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">CORE</p>
                </div>
                {/* Stack Item 2 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">memory</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">PyTorch</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">ML/AI</p>
                </div>
                {/* Stack Item 3 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">view_in_ar</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">WebGL</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">GRAPHICS</p>
                </div>
                {/* Stack Item 4 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">dns</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">Docker</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">DEVOPS</p>
                </div>
                {/* Stack Item 5 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">database</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">PostgreSQL</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">DATA</p>
                </div>
                {/* Stack Item 6 */}
                <div className="bg-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-container-lowest transition-colors aspect-[4/3]">
                  <span className="material-symbols-outlined text-[36px] text-ink-black mb-3">terminal</span>
                  <h4 className="font-code text-[14px] font-bold text-ink-black">Rust</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">SYSTEMS</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
