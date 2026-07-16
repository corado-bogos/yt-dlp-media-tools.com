// Single source of truth for site content.
// All copy is taken verbatim from the yt-dlp-media-tools repository.
// Repo: https://github.com/corado-bogos/yt-dlp-media-tools

export const site = {
  name: 'yt-dlp-media-tools',
  short: 'ytmt',
  version: 'v1.3.0',
  url: 'https://yt-dlp-media-tools.com',
  repo: 'https://github.com/corado-bogos/yt-dlp-media-tools',
  issues: 'https://github.com/corado-bogos/yt-dlp-media-tools/issues',
  ytdlp: 'https://github.com/yt-dlp/yt-dlp',
  ffmpeg: 'https://ffmpeg.org',
  email: 'corado.dev@gmail.com',
  tagline: 'Download video & audio, the simple way.',
  intro:
    'A beginner-friendly macOS terminal tool for downloading videos and audio from YouTube and other platforms. Wraps yt-dlp in a simple step-by-step interface — no commands to memorize.',
} as const;

export const install = {
  brew: 'brew install corado-bogos/tap/ytmt',
  trust: 'brew trust corado-bogos/tap',
  curl:
    'bash -c "$(curl -fsSL https://raw.githubusercontent.com/corado-bogos/yt-dlp-media-tools/main/install.sh)"',
  run: 'ytmt',
  update: 'brew upgrade ytmt',
  uninstall: ['brew uninstall ytmt', 'brew untap corado-bogos/tap'],
} as const;

export const nav = [
  { label: 'Features', href: '/#features' },
  { label: 'How it works', href: '/#how' },
  { label: 'Formats', href: '/#formats' },
  { label: 'Install', href: '/#install' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Docs', href: '/docs' },
] as const;

// README → ## Features (verbatim)
export const features = [
  {
    icon: 'steps',
    title: 'Guided wizard',
    body: 'Four steps (save location → URL → format → cookies), with back/exit at every step. No flags to memorize.',
  },
  {
    icon: 'video',
    title: 'Video & audio',
    body: 'Download as MP4, WEBM, MP3, M4A, or FLAC.',
  },
  {
    icon: 'playlist',
    title: 'Playlists',
    body: 'Grabs whole playlists, numbering items with a zero-padded index.',
  },
  {
    icon: 'image',
    title: 'Thumbnails & metadata',
    body: 'Embedded automatically where the format supports it.',
  },
  {
    icon: 'archive',
    title: 'Archive tracking',
    body: 'Re-runs skip already-downloaded items (optional; toggle at startup).',
  },
  {
    icon: 'cookie',
    title: 'Browser cookies',
    body: 'Optional, for age-restricted or members-only content (Chrome, Firefox, Safari, Edge, Brave).',
  },
  {
    icon: 'activity',
    title: 'Clean progress',
    body: "A simple progress bar; yt-dlp's internal log noise is filtered out.",
  },
] as const;

// yt-dlp-media-tools.sh → section labels + menus (verbatim)
export const steps = [
  {
    n: '1/4',
    title: 'Save location',
    body: 'Pick where files are saved (Desktop by default) and choose whether to skip already-downloaded items.',
    image: '/screenshots/01-save-location.webp',
    alt: 'Step 1: choosing the save location in the terminal wizard',
    w: 916,
    h: 434,
  },
  {
    n: '2/4',
    title: 'Video or playlist URL',
    body: 'Paste the full link to a video or playlist. Short links, homepages, feeds and search pages are rejected.',
    image: '/screenshots/02-url.webp',
    alt: 'Step 2: pasting a video or playlist URL',
    w: 874,
    h: 200,
  },
  {
    n: '3/4',
    title: 'Download mode',
    body: 'Choose one of five formats — the menu explains each option.',
    image: '/screenshots/03-download-mode.webp',
    alt: 'Step 3: choosing the download mode / format',
    w: 888,
    h: 358,
    menu: [
      ['1', 'MP4', 'Best video quality'],
      ['2', 'WEBM', 'Native YouTube quality, thumbnail saved as JPG'],
      ['3', 'MP3', 'Maximum compatibility'],
      ['4', 'M4A', 'Good audio quality'],
      ['5', 'FLAC', 'Lossless (no thumbnail)'],
    ],
  },
  {
    n: '4/4',
    title: 'Browser cookies',
    body: 'Optional. Load cookies from a browser for age-restricted or members-only content — or skip.',
    image: '/screenshots/04-browser-cookies.webp',
    alt: 'Step 4: selecting a browser for cookies',
    w: 1068,
    h: 446,
    menu: [
      ['0', 'Skip', ''],
      ['1', 'Chrome', ''],
      ['2', 'Firefox', ''],
      ['3', 'Safari', ''],
      ['4', 'Edge', ''],
      ['5', 'Brave', ''],
    ],
  },
] as const;

// README → ## Formats (verbatim)
export const formats = [
  { n: '1', format: 'MP4', type: 'Video', thumbnail: 'Embedded', note: 'Best video quality' },
  { n: '2', format: 'WEBM', type: 'Video', thumbnail: 'Saved as .jpg', note: 'Native YouTube quality' },
  { n: '3', format: 'MP3', type: 'Audio', thumbnail: 'Embedded', note: 'Maximum compatibility' },
  { n: '4', format: 'M4A', type: 'Audio', thumbnail: 'Embedded', note: 'Good audio quality' },
  { n: '5', format: 'FLAC', type: 'Audio', thumbnail: 'None', note: 'Lossless' },
] as const;

// README → ## Options (verbatim)
export const options = [
  {
    name: 'YTMT_KEEP_LOG',
    default: '0',
    desc: 'Set to 1 to save the full yt-dlp log to the download folder.',
  },
  {
    name: 'YTMT_ASSUME_YES',
    default: '0',
    desc: 'Set to 1 to auto-confirm installer prompts.',
  },
] as const;

// Answers sourced from README / TROUBLESHOOTING / SECURITY (verbatim / grounded)
export const faq = [
  {
    q: 'Is it legal?',
    a: 'yt-dlp-media-tools is a personal, educational wrapper around yt-dlp — legal software. You are responsible for what you download and for complying with copyright law and the terms of service of the source platform. It is not affiliated with YouTube, Google, or any supported platform.',
  },
  {
    q: 'Does it work on Windows or Linux?',
    a: 'macOS only. It is not tested or supported on Linux, Windows, or WSL. Works on both Apple Silicon and Intel Macs.',
  },
  {
    q: 'Which sites can I download from?',
    a: 'ytmt wraps yt-dlp, so it works with YouTube and the many other platforms yt-dlp supports. Make sure the URL points to a public video or playlist.',
  },
  {
    q: 'How do I download age-restricted or members-only content?',
    a: 'Use the optional browser cookies step (Chrome, Firefox, Safari, Edge, Brave). Make sure you are logged into the site in that browser and not in a private/incognito window.',
  },
  {
    q: 'Where are my files saved?',
    a: 'Files are saved to the folder you choose at startup (Desktop by default). Playlist items include a zero-padded index, e.g. 001 - Artist - Title.mp3.',
  },
  {
    q: 'How do I reset archive tracking?',
    a: 'An archive.txt file in your save folder tracks completed downloads. To reset, delete or move it. To disable tracking entirely, choose No at the archive prompt on startup.',
  },
  {
    q: 'Does it change my system?',
    a: 'It is a shell tool that runs yt-dlp and system commands locally, and can optionally read browser cookies. Cookies are read locally and are never uploaded by this project. You remain responsible for the URLs you provide, the files you download, and system changes caused by scripts.',
  },
] as const;

export const docsPages = [
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    desc: 'Common fixes for install, startup, downloads, cookies and output.',
    icon: 'help',
  },
  {
    slug: 'changelog',
    title: 'Changelog',
    desc: 'Every notable change, release by release.',
    icon: 'book',
  },
  {
    slug: 'security',
    title: 'Security',
    desc: 'Security policy, cookie safety, and how to report a vulnerability.',
    icon: 'shield',
  },
] as const;
