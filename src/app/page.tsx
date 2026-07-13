"use client";

import React, { useState, useEffect } from "react";

interface Agent {
  name: string;
  provider: string;
  icon: string;
  time: string;
  isLive?: boolean;
  desc: string;
  tag: "Training" | "Indexer" | "Live-Fetch";
}

const INITIAL_AGENTS: Agent[] = [
  {
    name: "GPTBot",
    provider: "OpenAI",
    icon: "smart_toy",
    time: "2 minutes ago",
    desc: "The main training crawler. Scrapes the public web to gather data to train future models like GPT-5.",
    tag: "Training",
  },
  {
    name: "OAI-SearchBot",
    provider: "OpenAI",
    icon: "travel_explore",
    time: "15 minutes ago",
    desc: "The search indexer. Crawls sites so ChatGPT can surface real-time information and link to your site as a source.",
    tag: "Indexer",
  },
  {
    name: "Perplexity-User",
    provider: "Perplexity",
    icon: "search",
    time: "Real-time visit",
    isLive: true,
    desc: "The live-fetch bot. Fires when a user asks a highly specific or obscure question requiring real-time web browsing.",
    tag: "Live-Fetch",
  },
  {
    name: "ChatGPT-User",
    provider: "OpenAI",
    icon: "person_search",
    time: "Just now",
    desc: "The live-fetch bot. Only triggers when a human user is chatting with ChatGPT and actively asks it to read or summarize a specific URL.",
    tag: "Live-Fetch",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [streamActive, setStreamActive] = useState(true);
  const [subscribedEmail, setSubscribedEmail] = useState("");
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  // Simulate a live streaming addition every 10 seconds if stream is active
  useEffect(() => {
    if (!streamActive) return;

    const interval = setInterval(() => {
      const liveBots: Agent[] = [
        {
          name: "ClaudeBot",
          provider: "Anthropic",
          icon: "psychology",
          time: "Just now",
          desc: "The training crawler. Gathers public content to train future versions of the Claude model.",
          tag: "Training",
        },
        {
          name: "Claude-SearchBot",
          provider: "Anthropic",
          icon: "travel_explore",
          time: "Just now",
          desc: "The search indexer. Evaluates and indexes content so Claude can return better search-style answers with citations.",
          tag: "Indexer",
        },
        {
          name: "Claude-User",
          provider: "Anthropic",
          icon: "person_search",
          time: "Just now",
          desc: "The live-fetch bot. Fires when a real person asks Claude to visit a specific URL.",
          tag: "Live-Fetch",
        },
        {
          name: "claude-code",
          provider: "Anthropic",
          icon: "terminal",
          time: "Just now",
          desc: "Developer-focused bot. Triggers when developers use Anthropic's command-line coding tool and ask to fetch a URL.",
          tag: "Live-Fetch",
        },
        {
          name: "PerplexityBot",
          provider: "Perplexity",
          icon: "travel_explore",
          time: "Just now",
          desc: "The search indexer. General-purpose crawler that builds the massive index powering cited answers.",
          tag: "Indexer",
        },
      ];

      const newBot = {
        ...liveBots[Math.floor(Math.random() * liveBots.length)],
        time: "Just now",
      };

      setAgents((prev) => {
        // Prevent duplicate logs if already present
        const filtered = prev.filter((a) => a.name !== newBot.name);
        return [newBot, ...filtered.slice(0, 4)];
      });
    }, 12000);

    return () => clearInterval(interval);
  }, [streamActive]);

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? agent.tag === selectedTag : true;
    return matchesSearch && matchesTag;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribedEmail) {
      setSubscribeSuccess(true);
      setTimeout(() => {
        setSubscribeSuccess(false);
        setSubscribedEmail("");
      }, 4000);
    }
  };

  return (
    <div className="bg-background min-h-screen text-on-surface flex flex-col font-sans antialiased">
      {/* TopNavBar */}
      <nav className="bg-surface/90 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="text-headline-md font-headline-md font-bold text-primary tracking-tight">
            AgentGate
          </div>

          <div className="hidden md:flex space-x-8">
            <a
              className="text-primary font-bold border-b-2 border-primary font-label-md text-label-md py-1"
              href="#features"
            >
              Features
            </a>
            <a
              className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md py-1"
              href="#stats"
            >
              Statistics
            </a>
            <a
              className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md py-1"
              href="#pricing"
            >
              Pricing
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-on-surface-variant font-medium hover:text-primary transition-colors font-label-md text-label-md cursor-pointer">
              Login
            </button>
            <button className="bg-primary text-on-primary px-6 py-2.5 rounded-md font-bold hover:bg-neutral-800 transition-colors duration-150 font-label-md text-label-md shadow-sm cursor-pointer">
              Get Started
            </button>
          </div>

          {/* Hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-primary focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile menu container */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-outline-variant/40 px-6 py-8 flex flex-col space-y-4 shadow-lg animate-in fade-in slide-in-from-top-4 duration-200">
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="text-primary font-bold text-lg"
              href="#features"
            >
              Features
            </a>
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="text-on-surface-variant font-medium text-lg"
              href="#stats"
            >
              Statistics
            </a>
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="text-on-surface-variant font-medium text-lg"
              href="#pricing"
            >
              Pricing
            </a>
            <hr className="border-outline-variant/20 my-2" />
            <div className="flex flex-col gap-3 pt-2">
              <button className="w-full text-center py-2.5 text-on-surface-variant font-bold hover:text-primary">
                Login
              </button>
              <button className="w-full bg-primary text-on-primary py-3 rounded-md font-bold hover:bg-neutral-800">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden px-margin-mobile md:px-margin-desktop border-b border-surface-container-high bg-gradient-to-b from-white to-surface">
        <div className="max-w-container-max mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 transition-colors rounded-full text-xs font-semibold text-neutral-800 mb-6 border border-neutral-200/60 shadow-xs cursor-pointer">
            <span className="material-symbols-outlined text-[14px]">shield</span>
            AI Traffic Analytics Engine
          </div>
          <h1 className="font-display-lg text-display-lg mb-6 max-w-4xl mx-auto tracking-tight text-on-surface leading-tight font-extrabold">
            Know how often users search your site in LLMs and when it last trained on your data
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
            Identify every LLM, crawler, and agent visiting your site. See when they last crawled, what data they indexed, and control training permissions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 rounded-md font-bold text-md hover:bg-neutral-800 transition-all shadow-md hover:shadow-lg cursor-pointer">
              Monitor Your Traffic for Free
            </button>
            <button className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-md font-bold text-md border border-neutral-300 hover:bg-neutral-50 hover:border-neutral-400 transition-all shadow-xs cursor-pointer">
              Request API Demo
            </button>
          </div>
        </div>

        {/* Diagonal architectural background patterns */}
        <div className="absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-[30%] left-[10%] w-[600px] h-[600px] rounded-full bg-neutral-200/30 blur-3xl"></div>
          <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] rounded-full bg-neutral-300/20 blur-3xl"></div>
        </div>
      </section>

      {/* Live Stream Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/60 shadow-sm transition-all duration-300 hover:shadow-md">
            {/* Header */}
            <div className="bg-surface-container-low/70 px-6 py-5 border-b border-outline-variant/40 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary font-bold">
                  analytics
                </span>
                <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
                  Live Agent Stream
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setStreamActive(!streamActive)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded border flex items-center gap-1.5 transition-colors cursor-pointer ${
                    streamActive
                      ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                      : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${streamActive ? "bg-green-500 animate-pulse" : "bg-neutral-400"}`}></span>
                  {streamActive ? "Active" : "Paused"}
                </button>
                <span className="px-3 py-1.5 bg-neutral-100 text-on-surface font-label-md text-label-md font-semibold rounded-md border border-neutral-200/50 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>{" "}
                  142 Active Agents Identified
                </span>
              </div>
            </div>

            {/* Filter controls to show high-end engineering detail */}
            <div className="p-4 bg-neutral-50/50 border-b border-outline-variant/30 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-[18px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Filter agents by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-md py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black placeholder:text-neutral-400"
                />
              </div>
              <div className="flex gap-2">
                {["Training", "Indexer", "Live-Fetch"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      setSelectedTag((prev) => (prev === tag ? null : tag))
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                      selectedTag === tag
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Entries List */}
            <div className="divide-y divide-outline-variant/30 font-body-md text-body-md bg-white">
              {filteredAgents.length > 0 ? (
                filteredAgents.map((agent) => (
                  <div
                    key={agent.name}
                    className="p-6 hover:bg-neutral-50/70 transition-colors flex items-start gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center text-primary border border-neutral-200/50 shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {agent.icon}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1 gap-2">
                        <span className="font-bold text-on-surface truncate">
                          {agent.name}{" "}
                          <span className="text-xs font-normal text-neutral-400">
                            ({agent.provider})
                          </span>
                        </span>
                        <span
                          className={`text-xs shrink-0 ${
                            agent.isLive
                              ? "text-primary font-bold animate-pulse"
                              : "text-neutral-500"
                          }`}
                        >
                          {agent.time}
                        </span>
                      </div>
                      <div className="text-on-surface-variant text-sm leading-relaxed">
                        {agent.desc}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 text-xs font-bold rounded-md uppercase tracking-wider shrink-0 ${
                        agent.tag === "Training"
                          ? "bg-primary text-on-primary"
                          : agent.tag === "Indexer"
                          ? "border border-neutral-400 text-neutral-700"
                          : "bg-neutral-100 text-neutral-800 border border-neutral-200"
                      }`}
                    >
                      {agent.tag}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-neutral-500">
                  <span className="material-symbols-outlined text-[36px] mb-2 block">
                    search_off
                  </span>
                  No agents match your filter criteria.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-surface-container-low/50 p-4 text-center border-t border-outline-variant/30">
              <button className="text-primary font-bold font-label-md text-label-md hover:underline cursor-pointer">
                View Full Agent Analytics →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Agent Stats Section */}
      <section id="stats" className="py-24 px-margin-mobile md:px-margin-desktop bg-neutral-50 border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto">
          <div className="mb-16">
            <h2 className="font-headline-lg text-headline-lg font-bold mb-4 text-on-surface tracking-tight">
              Agent Statistics & Training
            </h2>
            <p className="text-on-surface-variant font-body-lg text-body-lg max-w-xl">
              Deep dive into the frequency and depth of AI training cycles on your infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Training Frequency */}
            <div className="bg-white border border-outline-variant/50 p-8 rounded-xl shadow-xs hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary font-bold">
                  bar_chart
                </span>
                <h3 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
                  Training Frequency (30d)
                </h3>
              </div>
              <div className="space-y-6">
                <div className="space-y-2 group">
                  <div className="flex justify-between font-label-md text-label-md text-sm">
                    <span className="font-medium text-neutral-700">
                      ChatGPT (OpenAI)
                    </span>
                    <span className="text-primary font-bold">42 sessions</span>
                  </div>
                  <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/50">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2 group">
                  <div className="flex justify-between font-label-md text-label-md text-sm">
                    <span className="font-medium text-neutral-700">
                      Claude (Anthropic)
                    </span>
                    <span className="text-on-surface font-bold">28 sessions</span>
                  </div>
                  <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/50">
                    <div
                      className="h-full bg-secondary rounded-full transition-all duration-1000 ease-out"
                      style={{ width: "60%" }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2 group">
                  <div className="flex justify-between font-label-md text-label-md text-sm">
                    <span className="font-medium text-neutral-700">Perplexity</span>
                    <span className="text-on-surface font-bold">15 sessions</span>
                  </div>
                  <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/50">
                    <div
                      className="h-full bg-neutral-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: "35%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Last Scanned Timeline */}
            <div className="bg-white border border-outline-variant/50 p-8 rounded-xl shadow-xs hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary font-bold">
                  timeline
                </span>
                <h3 className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
                  Last Scanned Timeline
                </h3>
              </div>
              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <div className="font-label-md text-label-md text-on-surface font-bold text-sm">
                    Technical Documentation
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Today, 14:22 • JSON, Markdown
                  </div>
                </div>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-neutral-400 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-neutral-400"></div>
                  </div>
                  <div className="font-label-md text-label-md text-on-surface font-bold text-sm">
                    Blog Archives
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Yesterday, 09:45 • HTML, Images
                  </div>
                </div>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-neutral-300 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-neutral-200"></div>
                  </div>
                  <div className="font-label-md text-label-md text-on-surface font-bold text-sm">
                    Pricing Tables
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Oct 24, 23:10 • Structured Data
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-container-max mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display-lg text-display-lg font-bold mb-6 text-on-surface tracking-tight leading-tight">
              Custom Solutions for Your Analytics Needs
            </h2>
            <p className="text-on-surface-variant font-body-lg text-body-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Every infrastructure is unique. We provide tailored monitoring and enforcement strategies for high-traffic platforms and enterprise data lakes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4 rounded-md font-bold text-md hover:bg-neutral-800 transition-colors shadow-md cursor-pointer">
                Contact Sales
              </button>
              <button className="w-full sm:w-auto bg-white border border-neutral-300 text-on-surface px-10 py-4 rounded-md font-bold text-md hover:bg-neutral-50 transition-colors shadow-xs cursor-pointer">
                Get a Quote
              </button>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-on-surface-variant">
              <div className="flex items-center gap-2 font-label-md text-label-md text-sm font-medium">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  verified_user
                </span>
                Enterprise Ready
              </div>
              <div className="flex items-center gap-2 font-label-md text-label-md text-sm font-medium">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  support_agent
                </span>
                24/7 Support
              </div>
              <div className="flex items-center gap-2 font-label-md text-label-md text-sm font-medium">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  speed
                </span>
                Real-Time Processing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-50 border-t border-outline-variant/30 mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto">
          <div className="lg:col-span-1">
            <div className="text-headline-md font-headline-md font-bold text-primary mb-4">
              AgentGate
            </div>
            <p className="text-on-surface-variant text-sm mb-6 max-w-xs leading-relaxed">
              Providing transparency and analytics for the age of autonomous agents.
            </p>
          </div>
          <div>
            <h4 className="text-on-surface font-bold text-sm mb-6 uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  API Reference
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-on-surface font-bold text-sm mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  className="text-on-surface-variant hover:text-primary transition-colors text-sm"
                  href="#"
                >
                  Security
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-on-surface font-bold text-sm mb-6 uppercase tracking-wider">
              Subscribe
            </h4>
            <p className="text-on-surface-variant text-sm mb-4 leading-relaxed">
              Stay updated on AI agent crawler signatures and defensive rules.
            </p>
            {subscribeSuccess ? (
              <div className="bg-neutral-100 text-neutral-800 p-3 rounded-md text-xs font-semibold border border-neutral-200">
                ✓ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  className="bg-white border border-neutral-300 rounded-md px-4 py-2 text-sm focus:ring-1 focus:ring-black focus:border-black outline-none flex-1 placeholder:text-neutral-400"
                  placeholder="Email address"
                  type="email"
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-3 rounded-md hover:bg-neutral-800 transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Submit"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="px-margin-mobile md:px-margin-desktop py-6 border-t border-outline-variant/20 max-w-container-max mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-on-surface-variant text-xs">
            © 2026 AgentGate AI. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">brand_family</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">alternate_email</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
