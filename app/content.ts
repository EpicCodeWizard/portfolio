export type Entry = {
  title: string
  href?: string
  date: string
  details?: string[]
  text?: string // `backticks` become inline code
  tech?: string
  links?: { label: string; href: string }[]
}

export type SectionId = "work" | "research" | "projects" | "awards"

export type Section = { id: SectionId; nav: string; title: string; entries: Entry[] }

// the home view shows the first three entries of each section
export const sections: Section[] = [
  {
    id: "work",
    nav: "Work",
    title: "Selected Work",
    entries: [
      {
        title: "Founding AI Engineer",
        date: "Jun 2026 – Present",
        details: ["CorePillar (VC-backed, stealth)"],
        text: "Built the evaluation and observability stack for a revenue-generating AI agent evaluation platform, from trace ingestion to judge scoring and RL data export. It processes 2K+ traces a day for 8 customers. Built a library of 65+ LLM-as-a-judge evaluators and 9 deterministic metrics reaching 94% agreement with human labels, and cut evaluation cost per trace by 41% with 8-model judge panels while holding 93% agreement.",
        tech: "LLM-as-a-Judge, Observability, RL Export",
      },
      {
        title: "Software Engineering Fellow",
        date: "Jul 2024 – Present",
        details: ["Santa Clara Schools Foundation"],
        text: "Rebuilt the donation and outreach site behind a 6.5K-member nonprofit's $100K annual campaign, covering 30 district schools. Online donations rose 134%.",
        tech: "Wix Velo, JavaScript",
      },
      {
        title: "Freelance Software Engineer · Top 7%",
        date: "Dec 2022 – Sep 2025",
        details: ["Replit Bounty Hunters"],
        text: "Completed 18 client contracts. Shipped a production RAG system for NYT-bestselling author Shane Parrish over 800+ private documents, and a video pipeline for 12M-subscriber creator Orkun Isitmak that cut production time from 7 hours to under 1.",
        tech: "OpenAI, PyTorch, FFmpeg",
      },
      {
        title: "Senior Developer",
        date: "Sep 2023 – Aug 2025",
        details: ["Xatalyst Labs (Constellation Technologies)"],
        text: "Built 12 React Native screens for an investor-backed AI fitness startup, with MediaPipe pose detection giving real-time form feedback at 60 FPS. Led a 3-person team on a two-sided sponsor marketplace.",
        tech: "React Native, MediaPipe, Figma",
      },
      {
        title: "Software & Hardware Engineering Intern",
        date: "Jun – Aug 2024",
        details: ["Seeed Studio"],
        text: "Built a network of 24 ESP32-S3 sensor nodes streaming structural-vibration data at 120 Hz over MQTT to a React.js dashboard, with 99.2% of samples arriving over a 2-week run. Earned 2nd place at the NextFlex-sponsored FlexFactor competition.",
        tech: "ESP32, MQTT, React.js",
      },
      {
        title: "Backend Developer (Health Hacks Hackathon)",
        date: "Aug 2022",
        details: ["Stanford Research to the People"],
        text: "Shipped the org's first patient-matching GUI for rare-disease researchers and cut matching latency from 8.0 s to 2.2 s (3.6x) by denormalizing and caching Airtable lookups.",
        tech: "React.js, Airtable, Caching",
      },
    ],
  },
  {
    id: "research",
    nav: "Research",
    title: "Research",
    entries: [
      {
        title: "Monocular Badminton Speed Estimation with Air Drag and Court Geometry",
        href: "https://arxiv.org/abs/2611.00031",
        date: "Oct 2026",
        details: ["Second Author · with researchers from Stanford & USC", "CVWW 2027 (Under Review), arXiv:2611.00031"],
      },
      {
        title: "One-Step Gains, Rollout Losses: When Does Hard-Coding the Integrator Help?",
        date: "Nov 2026",
        details: ["Second Author · with researchers from Stanford, USC & Barcelona", "L4DC 2027 (Under Review)"],
      },
      {
        title: "Context Adaptation and Kinematic Decoders for Small World Models",
        date: "Sep 2026",
        details: ["Second Author · with researchers from USC & Rice", "Manuscript"],
      },
      {
        title: "Female Representation in Cardiothoracic Surgery Training: Eighteen-Year Trends in Independent and Integrated Pathways",
        date: "Dec 2026",
        details: ["Third Author · with Stanford, USC Keck, Barcelona & King's College London", "JTCVS Open (Under Review)"],
      },
      {
        title: "A Mamba Fixed-Size Recurrent State Keeps Shaping Behavior After the Evidence Is Gone",
        date: "Sep 2026",
        details: ["Co-Author · with researchers from Caltech, USC & Columbia", "Manuscript"],
      },
      {
        title: "Unweighted Ensembles of AI-Text Detectors Underperform Their Strongest Member",
        date: "Aug 2026",
        details: ["Co-Author · with researchers from Caltech, USC & Columbia", "Manuscript"],
      },
      {
        title: "Opportunities and Risks in Real-Time AI for Cardiac Surgery",
        date: "Nov 2026",
        details: ["Co-Author · with USC Keck & IRCCS Milan", "Journal of Cardiothoracic Surgery (In Preparation)"],
      },
      {
        title: "Documenting Relevant Patient-Initiated Generative AI Use in Clinical Trials",
        date: "Oct 2026",
        details: ["Co-Author · with clinicians & researchers from USC Keck & Barcelona", "Frontiers in Digital Health (Under Review)"],
      },
      {
        title: "Early Educational Experiences in Adult and Congenital Cardiothoracic Surgery",
        date: "Nov 2026",
        details: ["Co-Author · with clinicians from Melbourne, Udine & USC Keck", "Manuscript"],
      },
    ],
  },
  {
    id: "projects",
    nav: "Projects",
    title: "Featured Projects",
    entries: [
      {
        title: "Tetherly",
        href: "https://tetherly.tools/",
        date: "Sep 2026 – Present",
        text: "Open-source Microsoft Phone Link alternative for iPhone, made of two apps that share one data link. A Swift app on the iPhone serves files, photos, clipboard, camera and mic over USB, Wi-Fi or Bluetooth, and a Rust app on the PC picks the link. Screen video is decoded on the GPU, and the phone shows up in Windows as a webcam, a mic and a drive. 230K+ lines of Rust, a 44K-line Swift app and 2,300+ tests. Video over cable lands in 21.9 ms p50, about half of QuickTime's 41 ms.",
        tech: "Rust / Swift / C++ / CUDA",
        links: [{ label: "Live site", href: "https://tetherly.tools/" }, { label: "Source", href: "https://github.com/EpicCodeWizard/tetherly" }, { label: "iPhone app source", href: "https://github.com/EpicCodeWizard/tetherly-ios" }],
      },
      {
        title: "Sports Analytics Research",
        date: "Jul 2025 – Present",
        text: "Computer vision pipeline that turns one camera's badminton footage into 3D shuttle paths and shot types, built with a UCSC PhD mentor. A fine-tuned TrackNetV3 finds the shuttle at 30 FPS with 93% detection accuracy, and an unscented Kalman filter with a drag model cuts ghost detections by 54%. Court homography and drag-constrained fitting then recover the 3D path. Alongside it, YOLOv8, ByteTrack and RTMPose follow the players to classify 18 shot types at 86% accuracy.",
        tech: "PyTorch / OpenCV",
      },
      {
        title: "GradescopeCanvas",
        href: "https://gradescope-to-canvas.up.railway.app",
        date: "Oct 2026 – Present",
        text: "Unofficial web app that shows a student's Gradescope courses in a Canvas-style interface. Gradescope has no public API, so an async Rust server fetches its pages and reads them with a custom HTML parser. One Rust schema validates every call and generates the TypeScript client for the React frontend. The server also converts photos, stores settings in SQLite and links a phone by QR code to send in homework. It replaced an earlier Python backend.",
        tech: "Rust / React / TypeScript / SQLite",
        links: [{ label: "Live site", href: "https://gradescope-to-canvas.up.railway.app" }, { label: "Source", href: "https://github.com/EpicCodeWizard/gradescope-to-canvas" }],
      },
      {
        title: "punchy",
        href: "https://pypi.org/project/punchy/",
        date: "Dec 2026",
        text: "Python library that connects two programs directly, peer to peer, over an encrypted link. It starts 54 connection methods at the same time, including UDP and TCP hole punching, QUIC, WebRTC, local network discovery and router port mapping, and the first one that works carries the rest of the setup. It then speed tests the working paths and moves to the fastest. If a path drops, traffic switches to the next one without losing data. Install it with `pip install punchy`.",
        tech: "Python / asyncio / QUIC / WebRTC",
        links: [{ label: "PyPI", href: "https://pypi.org/project/punchy/" }, { label: "Source", href: "https://github.com/EpicCodeWizard/punchy" }],
      },
      {
        title: "Desmos Music Player",
        href: "https://whydoesmygraph.wtf",
        date: "Dec 2026",
        text: "Turns a song into a Desmos graph you can hear. Paste a video link or drop in a file, and a Rust server finds the tune with signal processing alone, no trained models, then draws it as a line that Desmos plays with its own Hear Graph button. A 40 second clip took 123 s in the first Python prototype and takes 3.1 to 4.0 s in Rust on the same PC. It got 62 of 62 notes right on Ode to Joy.",
        tech: "Rust / JavaScript / FFmpeg",
        links: [{ label: "Live site", href: "https://whydoesmygraph.wtf" }, { label: "Source", href: "https://github.com/EpicCodeWizard/desmos-music-player" }, { label: "Example graph", href: "https://www.desmos.com/calculator/wyt5gtmrbw" }],
      },
      {
        title: "Mathify",
        date: "Mar 2024 – Present",
        text: "Turns a math prompt into a narrated, animated video lesson. Planner, writer, codegen and validator agents emit Manim code and repair it from render errors, lifting first-pass render success from 37% to 94%. A Redis and Celery queue feeds sandboxed render workers, FFmpeg adds the narration, and a Next.js frontend streams the progress. Recognized by Adobe at Los Altos Hacks VIII.",
        tech: "Claude API / Manim / Redis / Next.js",
      },
      {
        title: "ScreenExtend",
        href: "https://screenextend.app/",
        date: "Jan 2024 – Present",
        text: "Open-source app that turns a phone or tablet browser into a wireless second monitor for Windows and macOS, with nothing to install on the phone or tablet. The host creates a virtual display for each device, captures and encodes it on the GPU, and streams it over WebRTC, while touch, pen and keyboard input comes back over data channels. 150K+ lines of Rust, 1,800+ tests, 5K+ downloads and 100+ monthly active users. Ranked top 1% of high school summer engineering projects at Hack Club Stardance.",
        tech: "Rust / WebRTC",
        links: [{ label: "Live site", href: "https://screenextend.app/" }, { label: "Source", href: "https://github.com/ScreenExtend/ScreenExtend" }],
      },
      {
        title: "convert-skill",
        href: "https://github.com/EpicCodeWizard/convert-skill",
        date: "Dec 2026",
        text: "Open-source AI agent skill that converts local files on Windows. Type \"/convert talk.mp4 mp3 trimmed from 0:10 to 0:25\" and it picks the right tool, runs it and reports any quality limit. It lists 2,165 conversions from 217 input formats, including video, camera RAW, Office, ebooks, CAD and fonts. Converters download from their official sources only when needed, and each one is verified and scanned before use.",
        tech: "Python / PowerShell",
        links: [{ label: "Source", href: "https://github.com/EpicCodeWizard/convert-skill" }],
      },
      {
        title: "Funding Your Futures",
        href: "https://github.com/EpicCodeWizard/FYF-v2-public",
        date: "Jun 2024 – Present",
        text: "Solo-built financial-literacy simulation used at gym-scale events by 200+ high schoolers. Student and admin screens stay in sync over Server-Sent Events, and Amazon Bedrock writes each student a graded report. Funded with $2.5K from Mission City Federal Credit Union.",
        tech: "Next.js / SSE",
        links: [{ label: "Source", href: "https://github.com/EpicCodeWizard/FYF-v2-public" }],
      },
      {
        title: "AI-Powered DECA Training Platform",
        href: "https://github.com/EpicCodeWizard/wbetrain-v2-public",
        date: "Jun 2023 – Mar 2026",
        text: "Adaptive DECA training platform predicting topic weaknesses at 87% accuracy. Platform users scored 10 percentage points higher on practice tests than the cohort before them, and students took 4 of 10 California ICDC finance qualification spots.",
        tech: "Python / Scikit-learn",
        links: [{ label: "Source", href: "https://github.com/EpicCodeWizard/wbetrain-v2-public" }],
      },
    ],
  },
  {
    id: "awards",
    nav: "Awards",
    title: "Awards",
    entries: [
      {
        title: "25+ Hackathon Awards",
        href: "https://devpost.com/EpicCodeWizard",
        date: "2022 – 2026",
        text: "$4K+ in winnings, Adobe sponsor recognition and an invitation to Spire Global HQ",
      },
      {
        title: "LA Hacks AI Hackathon",
        date: "2026",
        text: "1st place, Creao AI, out of 128",
      },
      {
        title: "GilroyHacks",
        date: "2025",
        text: "1st place out of 17",
      },
      {
        title: "HackMerced VII",
        date: "2025",
        text: "2nd place out of 60",
      },
      {
        title: "BayHacks",
        date: "2024",
        text: "3rd place out of 63",
      },
      {
        title: "PioneerHacks V",
        date: "2024",
        text: "3rd place out of 44",
      },
      {
        title: "PioneerHacks IV",
        date: "2023",
        text: "2nd place out of 23",
      },
      {
        title: "CyberPatriots Semifinalist",
        date: "2024",
        text: "Top 3% Linux score internationally",
      },
      {
        title: "Berkeley Math Tournament Integration Bee",
        date: "2025",
        text: "Quarterfinalist, top 8 of 100+ competitors",
      },
    ],
  },
]
