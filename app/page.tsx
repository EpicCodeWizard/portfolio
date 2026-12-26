"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import desmosGraph from "./desmos-ode-to-joy.png"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.05, rootMargin: "0px 0px -20% 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {["intro", "work", "research", "projects", "awards", "connect"].map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                activeSection === section ? "bg-foreground" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => {
            sectionsRef.current[0] = el
          }}
          className="min-h-screen flex items-center opacity-0"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">PORTFOLIO / 2026</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  Sarvesh
                  <br />
                  <span className="text-muted-foreground">Madullapalli</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Software engineer working on
                  <span className="text-foreground"> AI agent evaluation</span>,
                  <span className="text-foreground"> low-latency Rust</span> systems, and
                  <span className="text-foreground"> ML research</span>. CS and Physics at
                  <span className="text-foreground"> UCLA</span>.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Open to Summer 2027 internships
                  </div>
                  <div>Bay Area, CA</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">CURRENTLY</div>
                <div className="space-y-2">
                  <div className="text-foreground">Founding AI Engineer</div>
                  <div className="text-muted-foreground">@ CorePillar (VC-backed, stealth)</div>
                  <div className="text-xs text-muted-foreground">Jun 2026 – Present · San Francisco, CA</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">EDUCATION</div>
                <div className="space-y-2">
                  <div className="text-foreground">UCLA</div>
                  <div className="text-muted-foreground">B.S. Computer Science and Engineering & Physics</div>
                  <div className="text-xs text-muted-foreground">Junior</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">FOCUS</div>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Rust", "TypeScript", "C++", "PyTorch", "React"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="work"
          ref={(el) => {
            sectionsRef.current[1] = el
          }}
          className="py-12 sm:py-16 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Selected Work</h2>
              <div className="text-sm text-muted-foreground font-mono">2022 – 2026</div>
            </div>

            <div>
              {[
                {
                  year: "Jun 2026 – Present",
                  role: "Founding AI Engineer",
                  company: "CorePillar (VC-backed, stealth)",
                  description:
                    "Built the evaluation and observability stack for a revenue-generating AI agent evaluation platform, from trace ingestion to judge scoring and RL data export. It processes 2K+ traces a day for 8 customers. Built a library of 65+ LLM-as-a-judge evaluators and 9 deterministic metrics reaching 94% agreement with human labels, and cut evaluation cost per trace by 41% with 8-model judge panels while holding 93% agreement.",
                  tech: ["LLM-as-a-Judge", "Observability", "RL Export"],
                },
                {
                  year: "Jul 2024 – Present",
                  role: "Software Engineering Fellow",
                  company: "Santa Clara Schools Foundation",
                  description:
                    "Rebuilt the donation and outreach site behind a 6.5K-member nonprofit's $100K annual campaign, covering 30 district schools. Online donations rose 134%.",
                  tech: ["Wix Velo", "JavaScript"],
                },
                {
                  year: "Dec 2022 – Sep 2025",
                  role: "Freelance Software Engineer · Top 7%",
                  company: "Replit Bounty Hunters",
                  description:
                    "Completed 18 client contracts. Shipped a production RAG system for NYT-bestselling author Shane Parrish over 800+ private documents, and a video pipeline for 12M-subscriber creator Orkun Isitmak that cut production time from 7 hours to under 1.",
                  tech: ["OpenAI", "PyTorch", "FFmpeg"],
                },
                {
                  year: "Sep 2023 – Aug 2025",
                  role: "Senior Developer",
                  company: "Xatalyst Labs (Constellation Technologies)",
                  description:
                    "Built 12 React Native screens for an investor-backed AI fitness startup, with MediaPipe pose detection giving real-time form feedback at 60 FPS. Led a 3-person team on a two-sided sponsor marketplace.",
                  tech: ["React Native", "MediaPipe", "Figma"],
                },
                {
                  year: "Jun – Aug 2024",
                  role: "Software & Hardware Engineering Intern",
                  company: "Seeed Studio",
                  description:
                    "Built a network of 24 ESP32-S3 sensor nodes streaming structural-vibration data at 120 Hz over MQTT to a React.js dashboard, with 99.2% of samples arriving over a 2-week run. Earned 2nd place at the NextFlex-sponsored FlexFactor competition.",
                  tech: ["ESP32", "MQTT", "React.js"],
                },
                {
                  year: "Aug 2022",
                  role: "Backend Developer (Health Hacks Hackathon)",
                  company: "Stanford Research to the People",
                  description:
                    "Shipped the org's first patient-matching GUI for rare-disease researchers and cut matching latency from 8.0 s to 2.2 s (3.6x) by denormalizing and caching Airtable lookups.",
                  tech: ["React.js", "Airtable", "Caching"],
                },
              ].map((job, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-14 gap-4 sm:gap-8 py-8 sm:py-10 first:pt-0 last:pb-0 last:border-b-0 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="lg:col-span-3">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                      {job.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3 lg:mr-[-50px]">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{job.role}</h3>
                      <div className="text-muted-foreground">{job.company}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{job.description}</p>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap content-start gap-x-4 gap-y-2 lg:justify-end lg:pt-1.5">
                    {job.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="research"
          ref={(el) => {
            sectionsRef.current[2] = el
          }}
          className="py-12 sm:py-16 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Research</h2>
              <div className="text-sm text-muted-foreground font-mono">2026</div>
            </div>

            <div>
              {[
                {
                  title: "Monocular Badminton Speed Estimation with Air Drag and Court Geometry",
                  role: "Second Author · with researchers from Stanford & USC",
                  status: "CVWW 2027 (Under Review), arXiv:2611.00031",
                  date: "Oct 2026",
                  url: "https://arxiv.org/abs/2611.00031",
                },
                {
                  title: "One-Step Gains, Rollout Losses: When Does Hard-Coding the Integrator Help?",
                  role: "Second Author · with researchers from Stanford, USC & Barcelona",
                  status: "L4DC 2027 (Under Review)",
                  date: "Nov 2026",
                  url: null,
                },
                {
                  title: "Context Adaptation and Kinematic Decoders for Small World Models",
                  role: "Second Author · with researchers from USC & Rice",
                  status: "Manuscript",
                  date: "Sep 2026",
                  url: null,
                },
                {
                  title:
                    "Female Representation in Cardiothoracic Surgery Training: Eighteen-Year Trends in Independent and Integrated Pathways",
                  role: "Third Author · with Stanford, USC Keck, Barcelona & King's College London",
                  status: "JTCVS Open (Under Review)",
                  date: "Dec 2026",
                  url: null,
                },
                {
                  title: "A Mamba Fixed-Size Recurrent State Keeps Shaping Behavior After the Evidence Is Gone",
                  role: "Co-Author · with researchers from Caltech, USC & Columbia",
                  status: "Manuscript",
                  date: "Sep 2026",
                  url: null,
                },
                {
                  title: "Unweighted Ensembles of AI-Text Detectors Underperform Their Strongest Member",
                  role: "Co-Author · with researchers from Caltech, USC & Columbia",
                  status: "Manuscript",
                  date: "Aug 2026",
                  url: null,
                },
                {
                  title: "Opportunities and Risks in Real-Time AI for Cardiac Surgery",
                  role: "Co-Author · with USC Keck & IRCCS Milan",
                  status: "Journal of Cardiothoracic Surgery (In Preparation)",
                  date: "Nov 2026",
                  url: null,
                },
                {
                  title: "Documenting Relevant Patient-Initiated Generative AI Use in Clinical Trials",
                  role: "Co-Author · with clinicians & researchers from USC Keck & Barcelona",
                  status: "Frontiers in Digital Health (Under Review)",
                  date: "Oct 2026",
                  url: null,
                },
                {
                  title: "Early Educational Experiences in Adult and Congenital Cardiothoracic Surgery",
                  role: "Co-Author · with clinicians from Melbourne, Udine & USC Keck",
                  status: "Manuscript",
                  date: "Nov 2026",
                  url: null,
                },
              ].map((paper) => {
                const RowTag = paper.url ? "a" : "div"
                return (
                  <RowTag
                    key={paper.title}
                    {...(paper.url ? { href: paper.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid lg:grid-cols-12 gap-2 sm:gap-6 py-6 first:pt-0 last:pb-0 last:border-b-0 border-b border-border/50 hover:border-border transition-colors duration-500"
                  >
                    <div className="lg:col-span-8 space-y-1">
                      <h3 className="text-base sm:text-lg font-medium group-hover:text-muted-foreground transition-colors duration-300">
                        {paper.title}
                      </h3>
                      <div className="text-sm text-muted-foreground">{paper.role}</div>
                    </div>
                    <div className="lg:col-span-4 flex flex-col lg:items-end lg:text-right gap-1 lg:pt-1.5 text-xs text-muted-foreground font-mono">
                      <span className={paper.url ? "group-hover:text-foreground transition-colors duration-300" : ""}>
                        {paper.status}
                      </span>
                      <span>{paper.date}</span>
                    </div>
                  </RowTag>
                )
              })}
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={(el) => {
            sectionsRef.current[3] = el
          }}
          className="py-12 sm:py-16 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">Featured Projects</h2>

            <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
              {[
                {
                  title: "ScreenExtend",
                  excerpt:
                    "Open-source app that turns a phone or tablet browser into a wireless second monitor for Windows and macOS, with nothing to install on the phone or tablet. 150K+ lines of Rust, 1,800+ tests, 5K+ downloads and 100+ monthly active users. Ranked top 1% of high school summer engineering projects at Hack Club Stardance.",
                  date: "Jan 2024 – Present",
                  readTime: "Rust / WebRTC",
                  url: "https://screenextend.app/",
                },
                {
                  title: "Tetherly",
                  excerpt:
                    "Open-source Microsoft Phone Link alternative for iPhone. Brings screen mirroring with remote control, notifications, calls, clipboard, files and photos to Windows, and turns the iPhone into a webcam and mic, over USB, Wi-Fi or Bluetooth. 230K+ lines of Rust, a 44K-line Swift companion app and 2,300+ tests. Video over cable lands in 21.9 ms p50, about half of QuickTime's 41 ms.",
                  date: "Sep 2026 – Present",
                  readTime: "Rust / Swift / CUDA",
                  url: "https://tetherly.tools/",
                },
                {
                  title: "Desmos Music Player",
                  excerpt:
                    "Turns a song into a Desmos graph you can hear. Paste a video link or drop in a file, and a Rust server finds the tune with signal processing alone, no trained models, then draws it as a line that Desmos plays with its own Hear Graph button. A 40 second clip took 123 s in the first Python prototype and takes 3.1 to 4.0 s in Rust on the same PC. It got 62 of 62 notes right on Ode to Joy.",
                  date: "Dec 2026",
                  readTime: "Rust / JavaScript / FFmpeg",
                  url: "https://whydoesmygraph.wtf",
                  image: {
                    src: desmosGraph.src,
                    alt: "Red stepped line on graph paper: part of Ode to Joy drawn by Desmos Music Player",
                  },
                  links: [
                    { label: "Live site", url: "https://whydoesmygraph.wtf" },
                    { label: "Source", url: "https://github.com/EpicCodeWizard/desmos-music-player" },
                    { label: "Example graph", url: "https://www.desmos.com/calculator/wyt5gtmrbw" },
                  ],
                },
                {
                  title: "convert-skill",
                  excerpt:
                    "Open-source AI agent skill that converts local files on Windows. Type \"/convert talk.mp4 mp3 trimmed from 0:10 to 0:25\" and it picks the right tool, runs it and reports any quality limit. It lists 2,165 conversions from 217 input formats, including video, camera RAW, Office, ebooks, CAD and fonts. Converters download from their official sources only when needed, and each one is verified and scanned before use.",
                  date: "Dec 2026",
                  readTime: "Python / PowerShell",
                  url: "https://github.com/EpicCodeWizard/convert-skill",
                },
                {
                  title: "Sports Analytics Research",
                  excerpt:
                    "With a UCSC PhD mentor, fine-tuned TrackNetV3 to track badminton shuttles at 30 FPS with 93% detection accuracy through smash motion blur. An unscented Kalman filter with a drag model cut ghost detections by 54%, and court homography with drag-constrained fitting recovers 3D trajectories from one camera. Classifies 18 shot types at 86% accuracy.",
                  date: "Jul 2025 – Present",
                  readTime: "PyTorch / OpenCV",
                  url: null,
                },
                {
                  title: "Mathify",
                  excerpt:
                    "Turns a math prompt into a narrated, animated video lesson. Planner, writer, codegen and validator agents emit Manim code and repair it from render errors, lifting first-pass render success from 37% to 94%. Recognized by Adobe at Los Altos Hacks VIII.",
                  date: "Mar 2024 – Present",
                  readTime: "Claude API / Manim",
                  url: null,
                },
                {
                  title: "Funding Your Futures",
                  excerpt:
                    "Solo-built financial-literacy simulation used at gym-scale events by 200+ high schoolers. Student and admin screens stay in sync over Server-Sent Events, and Amazon Bedrock writes each student a graded report. Funded with $2.5K from Mission City Federal Credit Union.",
                  date: "Jun 2024 – Present",
                  readTime: "Next.js / SSE",
                  url: "https://github.com/EpicCodeWizard/FYF-v2-public",
                },
                {
                  title: "AI-Powered DECA Training Platform",
                  excerpt:
                    "Adaptive DECA training platform predicting topic weaknesses at 87% accuracy. Platform users scored 10 percentage points higher on practice tests than the cohort before them, and students took 4 of 10 California ICDC finance qualification spots.",
                  date: "Jun 2023 – Mar 2026",
                  readTime: "Python / Scikit-learn",
                  url: "https://github.com/EpicCodeWizard/wbetrain-v2-public",
                },
              ].map((post, index) => {
                if (post.links) {
                  return (
                    <div
                      key={index}
                      className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center lg:col-span-2 p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors duration-500"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
                          <span>{post.date}</span>
                          <span className="text-right">{post.readTime}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-medium">{post.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                          {post.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors duration-300"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>
                      <a href={post.url} target="_blank" rel="noopener noreferrer">
                        <img
                          src={post.image.src}
                          alt={post.image.alt}
                          width={615}
                          height={280}
                          loading="lazy"
                          className="w-full h-auto rounded-md"
                        />
                      </a>
                    </div>
                  )
                }
                const CardTag = post.url ? "a" : "div"
                return (
                  <CardTag
                    key={index}
                    {...(post.url ? { href: post.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group block p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-500 hover:shadow-lg ${
                      post.url ? "cursor-pointer" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-medium group-hover:text-muted-foreground transition-colors duration-300">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>

                      {post.url ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                          <span>View project</span>
                          <svg
                            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground/70 font-mono">
                          <span>Private</span>
                        </div>
                      )}
                    </div>
                  </CardTag>
                )
              })}
            </div>
          </div>
        </section>

        <section
          id="awards"
          ref={(el) => {
            sectionsRef.current[4] = el
          }}
          className="py-12 sm:py-16 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">Awards</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "25+ Hackathon Awards",
                  detail: "$4K+ in winnings, Adobe sponsor recognition and an invitation to Spire Global HQ",
                  year: "2022 – 2026",
                  url: "https://devpost.com/EpicCodeWizard",
                },
                { title: "LA Hacks AI Hackathon", detail: "1st place, Creao AI, out of 128", year: "2026" },
                { title: "GilroyHacks", detail: "1st place out of 17", year: "2025" },
                { title: "HackMerced VII", detail: "2nd place out of 60", year: "2025" },
                { title: "BayHacks", detail: "3rd place out of 63", year: "2024" },
                { title: "PioneerHacks V", detail: "3rd place out of 44", year: "2024" },
                { title: "PioneerHacks IV", detail: "2nd place out of 23", year: "2023" },
                {
                  title: "CyberPatriots Semifinalist",
                  detail: "Top 3% Linux score internationally",
                  year: "2024",
                },
                {
                  title: "Berkeley Math Tournament Integration Bee",
                  detail: "Quarterfinalist, top 8 of 100+ competitors",
                  year: "2025",
                },
              ].map((award) => {
                const CardTag = award.url ? "a" : "div"
                return (
                  <CardTag
                    key={award.title}
                    {...(award.url ? { href: award.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group block p-4 sm:p-5 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors duration-300 ${
                      award.url ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-foreground">{award.title}</div>
                        <div className="text-sm text-muted-foreground">{award.detail}</div>
                        {award.url && (
                          <div className="pt-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                            View on Devpost →
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono whitespace-nowrap">{award.year}</div>
                    </div>
                  </CardTag>
                )
              })}
            </div>
          </div>
        </section>

        <section
          id="connect"
          ref={(el) => {
            sectionsRef.current[5] = el
          }}
          className="py-12 sm:py-16 opacity-0"
        >
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Let's Connect</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Looking for Summer 2027 software engineering and ML internships. Also open to research
                  collaborations.
                </p>

                <div className="space-y-4">
                  <Link
                    href="mailto:sarveshm@ucla.edu"
                    className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">sarveshm@ucla.edu</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">ELSEWHERE</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "GitHub", handle: "@EpicCodeWizard", url: "https://github.com/EpicCodeWizard" },
                  {
                    name: "LinkedIn",
                    handle: "sarvesh-madullapalli",
                    url: "https://www.linkedin.com/in/sarvesh-madullapalli/",
                  },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{social.handle}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">© 2026 Sarvesh Madullapalli. All rights reserved.</div>
              <div className="text-xs text-muted-foreground">Built with Next.js & Tailwind CSS</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              <a
                href="mailto:sarveshm@ucla.edu"
                aria-label="Email"
                className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}
