"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BookmarkIcon,
  LayersIcon,
  LinkIcon,
  MenuIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
} from "./icons";

type Trend = {
  title: string;
  category: "Character" | "Product" | "Transition";
  views: string;
  growth: string;
  age: string;
  image: string;
  accent: string;
};

const heroTrends: Trend[] = [
  { title: "Midnight phone reveal", category: "Product", views: "8.4M", growth: "+186%", age: "2d", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=85", accent: "#8aa5c8" },
  { title: "Box-drop transition", category: "Product", views: "5.7M", growth: "+92%", age: "3d", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=85", accent: "#b4c3d2" },
  { title: "Unexpected upgrade", category: "Character", views: "3.2M", growth: "+74%", age: "1d", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85", accent: "#d1a76c" },
  { title: "POV lifestyle hook", category: "Character", views: "2.9M", growth: "+68%", age: "4d", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85", accent: "#79a9dd" },
  { title: "Clean product loop", category: "Product", views: "2.8M", growth: "+61%", age: "2d", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=85", accent: "#d9dde5" },
  { title: "Gravity shoe shot", category: "Product", views: "2.1M", growth: "+48%", age: "5d", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=85", accent: "#a8947d" },
  { title: "Beauty transformation", category: "Transition", views: "1.6M", growth: "+39%", age: "1d", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=85", accent: "#d9a1a8" },
];

const trendingCards = heroTrends.slice(0, 6);

const models = [
  { name: "Kling 3.0", tag: "Best for motion", color: "model-blue" },
  { name: "Veo 3.1", tag: "Best for realism", color: "model-orange" },
  { name: "Seedance 1.5", tag: "Fast generations", color: "model-violet" },
];

export function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Agent");
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function submitPrompt(event: FormEvent) {
    event.preventDefault();
    setToast(prompt.trim() ? "Analysis workspace is coming next." : "Paste a video URL or describe your idea first.");
  }

  const filteredTrends = filter === "All" ? trendingCards : trendingCards.filter((trend) => trend.category === filter);

  return (
    <main className="site-shell">
      <section className="hero-section" id="home">
        <div className="hero-ambient ambient-left" />
        <div className="hero-ambient ambient-right" />
        <header className="header">
          <a className="brand" href="#home" aria-label="Viralab home">
            <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
            <span>viralab</span>
          </a>
          <nav className="nav-pill" aria-label="Primary navigation">
            <a className="active" href="#home">Home</a>
            <a href="#trends">Trends</a>
            <a href="#analyze">Analyze</a>
            <a href="#models">AI Models</a>
            <a href="#product">Product Videos</a>
            <a href="#blog">Blog</a>
          </nav>
          <div className="header-actions">
            <button className="login-button" type="button" onClick={() => setToast("Account access is coming next.")}>Log in</button>
            <button className="signup-button" type="button" onClick={() => setToast("Sign-up is coming next.")}>Sign up</button>
            <button className="mobile-menu" type="button" aria-expanded={mobileOpen} aria-label="Toggle menu" onClick={() => setMobileOpen((open) => !open)}><MenuIcon /></button>
          </div>
          {mobileOpen && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              <a href="#trends" onClick={() => setMobileOpen(false)}>Trends</a>
              <a href="#analyze" onClick={() => setMobileOpen(false)}>Analyze</a>
              <a href="#models" onClick={() => setMobileOpen(false)}>AI Models</a>
              <a href="#product" onClick={() => setMobileOpen(false)}>Product Videos</a>
            </nav>
          )}
        </header>

        <div className="hero-content">
          <p className="eyebrow"><span>NEW</span> AI video generator for viral content</p>
          <h1>Discover. Recreate. Publish.<br /><em>Your next viral video.</em></h1>
          <p className="hero-subtitle">Find rising TikTok trends, analyze why they work, and turn them into original AI videos for your character, brand, or product.</p>

          <div className="mode-tabs" role="tablist" aria-label="Creation mode">
            {["Agent", "Video", "Image"].map((item) => (
              <button key={item} className={mode === item ? "active" : ""} type="button" role="tab" aria-selected={mode === item} onClick={() => setMode(item)}>{item}</button>
            ))}
          </div>

          <form className="prompt-composer" onSubmit={submitPrompt}>
            <label className="sr-only" htmlFor="hero-prompt">Describe a video or paste a TikTok URL</label>
            <textarea id="hero-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Describe your video idea or paste a TikTok video URL to analyze and recreate..." />
            <div className="composer-footer">
              <div className="composer-tools">
                <button type="button" onClick={() => setToast("Asset upload will be connected to your media library.")}><PlusIcon /> Add assets</button>
                <button type="button" onClick={() => setToast("Creative skills are coming next.")}><LayersIcon /> Skills</button>
              </div>
              <button className="send-button" aria-label="Submit" type="submit"><ArrowUpIcon /></button>
            </div>
          </form>

          <div className="quick-actions" aria-label="Quick actions">
            <button type="button" onClick={() => setToast("Video analysis workspace is coming next.")}><SearchIcon /> Analyze a viral video <span>↗</span></button>
            <button type="button" onClick={() => setToast("Video recreation workspace is coming next.")}><LayersIcon /> Recreate a video <span>↗</span></button>
            <button type="button" onClick={() => document.querySelector("#product")?.scrollIntoView({ behavior: "smooth" })}><SparklesIcon /> Create a product video <span>↗</span></button>
            <button type="button" onClick={() => setToast("Product URL workflow is coming next.")}><LinkIcon /> Product URL to video <span>↗</span></button>
          </div>
        </div>

        <div className="reel-stage" aria-label="Trending videos ready to recreate">
          <div className="reel-row">
            {heroTrends.map((trend, index) => (
              <article className="hero-reel" key={trend.title} style={{ "--reel-accent": trend.accent } as React.CSSProperties}>
                <Image src={trend.image} alt="" fill sizes="(max-width: 720px) 38vw, 17vw" priority={index > 1 && index < 5} />
                <div className="reel-shade" />
                <span className="reel-rank">{index < 2 ? "HOT" : index < 5 ? "RISING" : "NEW"}</span>
                <button className="reel-play" type="button" aria-label={`Preview ${trend.title}`} onClick={() => setToast("Video preview will open here.")}><PlayIcon /></button>
                <div className="reel-caption">
                  <strong>{trend.title}</strong>
                  <span>{trend.views} views · {trend.growth}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="trends-section section" id="trends">
        <div className="section-heading heading-row">
          <div><p className="section-kicker"><span className="live-dot" /> Updated 18 minutes ago</p><h2>Trending now</h2><p>Real formats gaining momentum—analyzed and ready to recreate.</p></div>
          <div className="trend-filters" role="group" aria-label="Filter trends">
            {["All", "Product", "Character", "Transition"].map((item) => <button className={filter === item ? "active" : ""} key={item} type="button" onClick={() => setFilter(item)}>{item}</button>)}
          </div>
        </div>
        <div className="trend-grid">
          {filteredTrends.map((trend, index) => (
            <article className="trend-card" key={trend.title}>
              <div className="trend-media"><Image src={trend.image} alt={`${trend.title} trend preview`} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span className="trend-status">{index === 0 ? "#1 Rising" : trend.category}</span><button aria-label="Save trend" type="button" onClick={() => setToast("Trend saved to your collection.")}><BookmarkIcon /></button><div className="trend-stats"><span>▶ {trend.views}</span><span>↗ {trend.growth}</span></div></div>
              <div className="trend-body"><div className="trend-title"><h3>{trend.title}</h3><span>{trend.age} ago</span></div><p>Use the same hook and motion with your own assets.</p><div className="trend-meta"><span>1–2 assets</span><i /> <span>~45 sec</span><i /> <span>12 credits</span></div><div className="trend-actions"><button type="button" onClick={() => setToast("Personal recreation workspace is coming next.")}>Use my photo</button><button type="button" onClick={() => setToast("Product recreation workspace is coming next.")}>Use my product</button></div></div>
            </article>
          ))}
        </div>
        <button className="view-all" type="button" onClick={() => setToast("The complete trend directory is coming next.")}>View all 32 trends <ArrowRightIcon /></button>
      </section>

      <section className="analyze-section section" id="analyze">
        <div className="analyze-copy"><p className="section-kicker">Viral video analyzer</p><h2>Know why it works.<br /><em>Then make it yours.</em></h2><p>Paste a TikTok, Reels, or Shorts link. Viralab breaks down the hook, shots, pacing, prompts, required assets, and the best AI model to recreate it.</p><ul><li><span>01</span><div><strong>Hook and scene breakdown</strong><small>See the structure behind attention and retention.</small></div></li><li><span>02</span><div><strong>Recreation requirements</strong><small>Know which photos, clips, and product assets you need.</small></div></li><li><span>03</span><div><strong>One-click creation route</strong><small>Open the generator with the trend and model preselected.</small></div></li></ul></div>
        <div className="analysis-demo"><div className="demo-toolbar"><span>Video analysis</span><span className="demo-badge">Ready to recreate</span></div><div className="demo-content"><div className="demo-video"><Image src={heroTrends[3].image} alt="Example analyzed video" fill sizes="(max-width: 720px) 100vw, 32vw" /><button type="button" aria-label="Play analyzed video"><PlayIcon /></button></div><div className="demo-report"><p className="demo-label">Viral score</p><div className="score-row"><strong>92</strong><span>High potential</span></div><div className="report-item"><span>Hook</span><strong>Pattern interrupt in 0.8s</strong></div><div className="report-item"><span>Structure</span><strong>Reveal → Proof → Payoff</strong></div><div className="report-item"><span>Best model</span><strong>Kling 3.0</strong></div><button type="button" onClick={() => setToast("Generator route is coming next.")}>Recreate this video <ArrowRightIcon /></button></div></div></div>
      </section>

      <section className="product-section section" id="product">
        <div className="product-copy"><p className="section-kicker">AI video ad generator</p><h2>Turn any product into<br /><em>a scroll-stopping story.</em></h2><p>Paste a product URL, add a viral reference, and generate multiple product video variations ready to test.</p><div className="product-steps"><span><b>01</b> Import your product</span><span><b>02</b> Choose a trend</span><span><b>03</b> Generate variations</span></div><button className="primary-cta" type="button" onClick={() => setToast("Product video workspace is coming in the next phase.")}>Create a product video <ArrowRightIcon /></button></div>
        <div className="product-placeholder"><div className="workspace-top"><i /><i /><i /><span>Product video workspace</span><b>COMING NEXT</b></div><div className="workspace-body"><div className="workspace-sidebar"><span>V</span><i /><i /><i /></div><div className="workspace-form"><small>Product source</small><div className="fake-input">Paste a product URL <span>Import</span></div><small>Creative source</small><div className="fake-select active">Use a viral trend</div><div className="fake-select">Upload a reference ad</div><div className="skeleton-lines"><i /><i /><i /></div></div><div className="workspace-preview"><div className="preview-phone"><span>YOUR PRODUCT</span><SparklesIcon size={26} /></div></div></div><div className="workspace-overlay"><span><SparklesIcon /></span><strong>Product workspace placeholder</strong><small>The full generation flow will be connected after the frontend is approved.</small></div></div>
      </section>

      <section className="models-section section" id="models"><div className="section-heading centered"><p className="section-kicker">One workspace. The best models.</p><h2>Choose the right model<br />for every viral idea.</h2><p>Compare leading AI video models, then open the generator with your choice already configured.</p></div><div className="model-grid">{models.map((model, index) => <article className={`model-card ${model.color}`} key={model.name}><span className="model-index">0{index + 1}</span><div className="model-orb"><span>{model.name.charAt(0)}</span></div><div><p>{model.tag}</p><h3>{model.name}</h3><button type="button" onClick={() => setToast(`${model.name} model page is coming next.`)}>Explore model <ArrowRightIcon /></button></div></article>)}</div></section>

      <section className="blog-section section" id="blog"><div><p className="section-kicker">From the Viralab playbook</p><h2>Learn the trend.<br />Use it immediately.</h2></div><article><span>Model guide</span><h3>How to use a new AI video model before the trend gets crowded</h3><a href="#models">Read and try the model <ArrowRightIcon /></a></article><article><span>Creator guide</span><h3>From viral reference to original ad: a repeatable workflow</h3><a href="#analyze">Read and analyze a video <ArrowRightIcon /></a></article></section>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-symbol"><i /><i /><i /></span><span>viralab</span></a><p>Discover what is rising. Recreate what works.</p><nav><a href="#trends">Trends</a><a href="#analyze">Analyze</a><a href="#models">Models</a><a href="#product">Product videos</a></nav><small>© 2026 Viralab. Frontend preview.</small></footer>
      <div className={`toast ${toast ? "show" : ""}`} aria-live="polite">{toast}</div>
    </main>
  );
}
