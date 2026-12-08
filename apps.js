/**
 * Arguably Limited — App Catalog
 *
 * Adding a new app:
 *   1. Drop an icon PNG + screenshots into ./assets/
 *   2. Append a new entry object to ARGUABLY_APPS below
 *   3. Shelf navigation, screenshot stage, lightbox, and GitHub release links update automatically.
 */
window.ARGUABLY_APPS = [
  {
    id: "postlens",
    number: "01",
    name: "PostLens",
    icon: "assets/postlens_icon.png",
    tagline: "Your email, visualized.",
    badge: "Version 2.0",
    accent: "#0284c7",
    accentSoft: "rgba(2, 132, 199, 0.10)",
    specs: ["Windows 10/11", "Portable .exe (~48 MB)", "100% Offline"],
    description:
      "Unlock the patterns hidden inside your inbox. PostLens turns local Outlook .pst and .ost archives into an interactive dark-mode analytics suite—completely offline, with zero cloud uploads or telemetry.",
    highlights: [
      {
        icon: "lock",
        title: "100% Private & Local",
        text: "Analyzes Outlook PST/OST files directly on your PC, with VSS locked-file support and instant local snapshots."
      },
      {
        icon: "layers",
        title: "8 Analytics Tabs",
        text: "Explore KPI summaries, P90 response times, social graphs, heatmaps, habits & health, and per-contact deep dives."
      },
      {
        icon: "sliders",
        title: "Smart Filters & Reports",
        text: "Filter by folder, date, or contact, tune timezones, merge aliases, and export dark HTML or multi-page PDF reports."
      },
      {
        icon: "zap",
        title: "Fast Portable App",
        text: "Single standalone executable with zero installation—automatically adapts to speed through gigabyte archives."
      }
    ],
    faq: {
      question: "Don't use Outlook?",
      answerHtml:
        "No problem. Classic Outlook lets you sync any IMAP/Google/Microsoft email account into a local data file—or you can point PostLens directly at any archived <code>.pst</code> or <code>.ost</code> file on disk."
    },
    sourceUrl: null,
    release: {
      repo: "jonkt/arguablyawebsite",
      mode: "releases",
      assetPattern: /^PostLens.*\.exe$/i,
      fallbackUrl:
        "https://github.com/jonkt/arguablyawebsite/releases/download/v2.0/PostLens-2.0.exe",
      fallbackVersion: "v2.0"
    },
    mediaAspect: "wide",
    screenshots: [
      {
        label: "Overview",
        src: "assets/postlens_overview.png",
        alt: "PostLens v2.0 Overview tab showing KPI banner, top communicators, and daily email trend on public FOIA data",
        caption: "Overview — Executive KPI banner, Top 20 communicators, and volume trends."
      },
      {
        label: "Work Habits",
        src: "assets/postlens_health.png",
        alt: "PostLens v2.0 Work Habits & Health dashboard showing after-hours share, audience mix, latency distribution, and recurring topics",
        caption: "Work Habits & Health — Off-hours share, audience mix, reply latency, and recurring topics."
      },
      {
        label: "Social Graph",
        src: "assets/postlens_social.png",
        alt: "PostLens v2.0 Social Graph and Reciprocity scatter chart",
        caption: "Social Graph — Interactive communication network and sent/received reciprocity."
      },
      {
        label: "Content",
        src: "assets/postlens_content.png",
        alt: "PostLens v2.0 Content Analysis tab with subject word cloud and sentiment timeline",
        caption: "Content Analysis — Subject line word cloud and offline sentiment over time."
      },
      {
        label: "Timecards",
        src: "assets/postlens_timecards.png",
        alt: "PostLens v2.0 Timecards tab showing 7x24 sent and received heatmaps and timezone selector",
        caption: "Timecards — 7×24 activity heatmaps with automatic and configurable timezone calibration."
      }
    ]
  },
  {
    id: "deepphoto",
    number: "02",
    name: "DeepPhoto Studio",
    icon: "assets/deepphoto_icon.png",
    tagline: "Turn any photo into a 3D-printable relief.",
    badge: "Open Source · GPL-3.0",
    accent: "#c2610c",
    accentSoft: "rgba(194, 97, 12, 0.10)",
    specs: ["Windows 10/11", "DirectML Local AI", "STL & .3MF"],
    description:
      "Convert portraits, pets, and landscapes (HEIC, JPG, PNG) into watertight, print-ready bas-relief STL plaques or multi-color Bambu Studio .3MF assemblies—sculpted locally with AI depth estimation.",
    highlights: [
      {
        icon: "cpu",
        title: "Local AI Depth",
        text: "Automatic DirectML GPU acceleration on NVIDIA, AMD, and Intel graphics with multi-core CPU fallback."
      },
      {
        icon: "box",
        title: "Multi-Color .3MF",
        text: "Exports watertight meshes with separate AMS filament parts for base plaques and raised 3D captions."
      },
      {
        icon: "frame",
        title: "Frames & 3D Text",
        text: "Sculpt beveled, flat, or rounded border frames alongside raised or flush-inlay typography."
      },
      {
        icon: "zap",
        title: "Single Portable App",
        text: "Zero Python setup—launch the standalone executable or drop an image directly onto it."
      }
    ],
    faq: {
      question: "How does the local AI work?",
      answerHtml:
        "DeepPhoto Studio runs 100% locally on your PC so your photos never leave your device. On first launch, it downloads the open-source Depth Anything V2 model once (~370 MB) and fuses estimated depth with edge-preserving luminance detail."
    },
    sourceUrl: "https://github.com/jonkt/DeepPhoto/",
    release: {
      repo: "jonkt/DeepPhoto",
      mode: "latest",
      assetPattern: /\.exe$/i,
      fallbackUrl:
        "https://github.com/jonkt/DeepPhoto/releases/download/v1.0.0/DeepPhotoStudio-1.0.0.exe",
      fallbackVersion: "v1.0.0"
    },
    mediaAspect: "wide",
    screenshots: [
      {
        label: "3D Relief",
        src: "assets/deepphoto_3d.png",
        alt: "DeepPhoto Studio interactive 3D relief mesh preview with rounded frame and raised text",
        caption: "3D Relief — Real-time WebGL preview with custom frames, lighting, and multi-filament 3D captions."
      },
      {
        label: "Split Compare",
        src: "assets/deepphoto_split.png",
        alt: "DeepPhoto Studio side-by-side photo and sculpted relief comparison",
        caption: "Split Compare — Scrub across the original photo and generated relief side by side."
      },
      {
        label: "AI Depth",
        src: "assets/deepphoto_depth.png",
        alt: "DeepPhoto Studio monochrome depth map visualization",
        caption: "AI Depth — Inspect raw depth inference before sculpting height and smoothing."
      }
    ]
  },
  {
    id: "weatherlight",
    number: "03",
    name: "WeatherLight",
    icon: "assets/weatherlight_icon.png",
    tagline: "Visualize your weather forecast.",
    badge: "Freeware · Open Source",
    accent: "#4f46e5",
    accentSoft: "rgba(79, 70, 229, 0.10)",
    specs: ["Windows Tray", "Kuando Busylight", "Portable .exe"],
    description:
      "Enjoy a glanceable ambient weather forecast through your Kuando Busylight. Lightweight freeware that runs quietly in the background and mirrors the forecast right in your Windows system tray.",
    highlights: [
      {
        icon: "thermometer",
        title: "Glanceable Forecast",
        text: "Maps temperature to color and precipitation to subtle pulsing so you know what to expect at a glance."
      },
      {
        icon: "sparkles",
        title: "Zero-Config Location",
        text: "Automatically detects your local forecast on startup with clean customization whenever you want it."
      },
      {
        icon: "plug",
        title: "Busylight Native",
        text: "Plug-and-play USB hardware integration for Kuando Busylight devices with automatic device discovery."
      },
      {
        icon: "briefcase",
        title: "System Tray First",
        text: "Tiny footprint sitting unobtrusively in your tray—zero installer or background bloat."
      }
    ],
    faq: {
      question: "Don't have a Kuando Busylight?",
      answerHtml:
        'No worries—WeatherLight still works without hardware and displays the live forecast right in your Windows system tray. <a href="https://busylight.com/" target="_blank" rel="noopener noreferrer">Or you can pick up a Busylight here.</a>'
    },
    sourceUrl: "https://github.com/jonkt/weatherlight/",
    release: {
      repo: "jonkt/weatherlight",
      mode: "latest",
      assetPattern: /\.exe$/i,
      fallbackUrl:
        "https://github.com/jonkt/weatherlight/releases/download/v1.3/WeatherLight-1.3.exe",
      fallbackVersion: "v1.3"
    },
    mediaAspect: "square",
    screenshots: [
      {
        label: "Live Demo",
        src: "assets/Busylight-GIF.gif",
        alt: "WeatherLight color and pulsing demonstration on a Kuando Busylight",
        caption: "Live Hardware — Color encodes forecast temperature while pulsing alerts you to rain."
      }
    ]
  }
];
