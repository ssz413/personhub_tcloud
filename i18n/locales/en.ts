import type { Messages } from './zh'

const en: Messages = {
  meta: {
    title: 'PersonHub · One link to show all of you',
    description:
      'PersonHub is a personal-first content hub for presenting who you are. Build your personal page like stacking blocks, gathering your experience, work, links, interests and contact details in one place.',
    ogDescription:
      'Build your personal page like stacking blocks, gathering your experience, work, links, interests and contact details.',
    profileFallback: 'Personal Page',
    login: 'Sign in | PersonHub',
    register: 'Create account | PersonHub',
    studio: 'Studio · Build my page | PersonHub',
    account: 'Account settings | PersonHub'
  },
  language: {
    label: 'Language',
    switch: 'Switch language'
  },
  common: {
    backHome: '← Back home',
    login: 'Sign in',
    register: 'Sign up free',
    logout: 'Sign out',
    home: 'Home',
    studio: 'Studio',
    optional: 'Optional',
    delete: 'Delete',
    edit: 'Edit',
    collapse: 'Collapse',
    untitled: 'Untitled'
  },
  blocks: {
    hero: { label: 'Hero' },
    about: { label: 'About' },
    experience: { label: 'Experience' },
    works: { label: 'Work / Projects' },
    links: { label: 'Links' },
    interests: { label: 'Interests' },
    contact: { label: 'Contact' }
  },
  fonts: {
    sans: 'Modern Sans',
    serif: 'Elegant Serif',
    round: 'Rounded Sans',
    mono: 'Minimal Mono',
    handwritten: 'Handwritten',
    'noto-sans': 'Noto Sans SC',
    'noto-serif': 'Noto Serif SC',
    lxgw: 'LXGW WenKai',
    playfair: 'Playfair Display',
    inter: 'Inter',
    space: 'Space Grotesk',
    'plex-mono': 'IBM Plex Mono',
    cormorant: 'Cormorant Garamond',
    custom: 'Brand Font'
  },
  densities: {
    compact: 'Compact',
    comfortable: 'Comfortable',
    spacious: 'Spacious'
  },
  templates: {
    editorial: {
      name: 'Warm Editorial',
      desc: 'Creamy paper tones with brick-red accents, ideal for creatives and writers'
    },
    midnight: {
      name: 'Midnight Neon',
      desc: 'Deep space backdrop with neon green, ideal for portfolios and developers'
    },
    ocean: {
      name: 'Sea Salt Blue',
      desc: 'Crisp blue and white with deep ocean tones, ideal for a professional presence'
    },
    forest: {
      name: 'Forest Green',
      desc: 'Linen base with moss green and terracotta, ideal for nature and lifestyle'
    },
    blush: {
      name: 'Rose Blush',
      desc: 'Nude pink with wine red, ideal for photography and personal brands'
    },
    noir: {
      name: 'Noir Gold',
      desc: 'Minimal black and white with champagne gold, made for premium photography'
    },
    sunset: {
      name: 'Sunset Peach',
      desc: 'Peach orange with dusk purple, warm and story-driven lifestyle'
    },
    mint: {
      name: 'Mint Soda',
      desc: 'Mint green with citrus yellow, a fresh and airy profile'
    },
    mono: {
      name: 'Cool Mono',
      desc: 'Monospaced type with neutral gray, made for engineers and technical writers'
    },
    lilac: {
      name: 'Lilac Wave',
      desc: 'Misty purple with lilac pink, soft and artistic'
    },
    sand: {
      name: 'Dune Parchment',
      desc: 'Sand with moss green, warm and restrained editorial character'
    },
    matrix: {
      name: 'Matrix Terminal',
      desc: 'Deep black with neon green, a hacker-terminal aesthetic'
    },
    candy: {
      name: 'Candy Bubble',
      desc: 'Cherry pink with sky blue, a playful sweet personal brand'
    },
    ink: {
      name: 'Ink Vermilion',
      desc: 'Rice paper with vermilion red, oriental minimal calligraphy'
    },
    clay: {
      name: 'Clay Handmade',
      desc: 'Terracotta with olive green, ideal for crafts and lifestyle aesthetics'
    },
    cosmos: {
      name: 'Cosmic Nebula',
      desc: 'Deep space blue with aurora teal, a futuristic tech profile'
    },
    paper: {
      name: 'Paper Notes',
      desc: 'Warm white paper with handwriting, ideal for essays and personal notes'
    }
  },
  layouts: {
    grid: { label: 'Grid', desc: 'Even cards in a tidy grid' },
    masonry: { label: 'Masonry', desc: 'Staggered heights, great for visuals' },
    list: { label: 'List', desc: 'Wide rows, great for résumés and long copy' },
    spotlight: { label: 'Spotlight', desc: 'A larger first card that leads the story' }
  },
  platforms: {
    x: 'X / Twitter',
    instagram: 'Instagram',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    wechat: 'WeChat',
    xiaohongshu: 'Xiaohongshu',
    bilibili: 'Bilibili',
    douyin: 'Douyin',
    website: 'Personal website',
    email: 'Email',
    custom: 'Custom link'
  },
  landing: {
    nav: {
      philosophy: 'Philosophy',
      features: 'Features',
      explore: 'Featured pages'
    },
    header: {
      studio: 'Open Studio'
    },
    hero: {
      eyebrow: 'A personal-first content hub',
      titleLine1: 'One link,',
      titleLine2: 'all of you.',
      desc: 'Build your personal page like stacking blocks, gathering your experience, work, social profiles, interests and contact details into one entrance you define.',
      ctaUser: 'Continue building my page',
      ctaGuest: 'Sign up free and build my page',
      ghost: 'See how others present themselves',
      stat1Value: '7',
      stat1Label: 'Composable sections',
      stat2Value: '17',
      stat2Label: 'Basic + premium themes',
      stat3Value: '1',
      stat3Label: 'Page to tell your story',
      cardBadge: 'Featured page',
      cardChipExperience: 'Experience',
      cardChipWorks: 'Work',
      cardChipInterests: 'Interests'
    },
    audiences: [
      'Creators / KOLs',
      'Small shops',
      'Teams',
      'Professionals',
      'Students',
      'Freelancers',
      'Photographers',
      'Indie developers'
    ],
    philosophy: {
      eyebrow: 'Design philosophy',
      titleLine1: 'Not another',
      titleLine2: 'social network.',
      desc: 'We want a place to present yourself, not a place to connect people. No feed, no social comparison — only you and what you choose to show.',
      items: [
        {
          title: 'Curate, don’t post',
          desc: 'The core action is choosing what to show and how to arrange it, not being pushed by algorithms to keep producing. Every section is an exhibit.'
        },
        {
          title: 'One-page narrative, not endless pages',
          desc: 'Visitors scroll once to experience getting to know a person. Anchor navigation on desktop, a floating directory on mobile.'
        },
        {
          title: 'Zero social pressure',
          desc: 'No follower counts, visitor counts or online status, and no instant messaging. Only low-pressure ways to reach out, like email or booking.'
        },
        {
          title: 'You own the place',
          desc: 'Layout, color, typography and section order are 100% yours. The platform only provides the canvas and tools, never interfering with your presentation.'
        }
      ]
    },
    features: {
      eyebrow: 'Core features',
      titleLine1: 'A canvas and tools,',
      titleLine2: 'the rest is yours.',
      desc: 'From the first block to the final publish, Studio turns “who I am” into a page people can browse and remember.',
      items: [
        {
          title: 'A what-you-see-is-what-you-get studio',
          desc: 'Edit on the left, preview in real time on the right. Switch between desktop, tablet and mobile with one click. Changes save automatically.'
        },
        {
          title: '7 freely composable sections',
          desc: 'Hero, about, experience, work, links, interests and contact. Combine them like building blocks.'
        },
        {
          title: '17 themes and 4 layouts',
          desc: '5 basic themes plus 12 premium themes, with grid, masonry, list and spotlight layouts. Adjust primary and accent colors, text and background, plus fonts and density.'
        },
        {
          title: 'Reorder by dragging',
          desc: 'You decide which section appears first and which stays hidden. Visitors see the narrative order you carefully arranged.'
        },
        {
          title: 'AI assistant to refine your tags',
          desc: 'Generate interest tag suggestions from your content, find the words that express you faster, and adjust them by hand anytime.'
        },
        {
          title: 'One link, share anywhere',
          desc: 'SEO title and description are generated automatically, with PWA support for adding to your home screen. Share the link anywhere after publishing.'
        }
      ],
      visual: {
        studioRows: ['Hero', 'About', 'Work', 'Interests'],
        studioShow: 'Shown',
        studioEditing: 'Editing',
        studioHide: 'Hidden',
        blocksChips: ['Hero', 'About', 'Experience', 'Work', 'Links', 'Interests', 'Contact'],
        themeSwatches: ['Warm Editorial', 'Midnight Neon', 'Sea Salt Blue', 'Forest Green', 'Rose Blush'],
        dragRows: ['Experience', 'Work / Projects', 'Links'],
        aiTags: ['Brand narrative', 'Typography', 'City walks'],
        aiMore: '+ Generate more',
        publishCopy: 'Copy',
        publishTitle: 'Title',
        publishDesc: 'Description'
      }
    },
    explore: {
      eyebrow: 'Featured pages',
      titleLine1: 'See how they',
      titleLine2: 'present themselves.',
      desc: 'Five real example pages covering a designer, a developer, a photographer, a product manager and a motion designer. The one marked PRO has the motion pack enabled.',
      more: 'View page →',
      proBadge: 'PRO',
      proNote: 'The PRO example has the motion pack enabled — scroll through it to feel the difference.'
    },
    cta: {
      eyebrow: 'YOUR OWN PAGES',
      titleLine1: 'Stack the blocks,',
      titleLine2: 'build your personal page.',
      desc: 'No code, no design background required. Pick a theme, fill in your story, then publish.',
      buttonUser: 'Open Studio',
      buttonGuest: 'Sign up free and start building',
      note: 'Email sign-up · One account to manage your page and password · Content hosted by PersonHub'
    },
    footer: {
      tagline: 'One link to show all of you.',
      taglineSub: 'A personal-first content hub for presenting who you are.',
      product: 'Product',
      productStudio: 'Studio workspace',
      productFeatures: 'Features',
      productExplore: 'Example pages',
      philosophy: 'Philosophy',
      philosophyCurate: 'Curate, don’t post',
      philosophyStory: 'One-page narrative',
      philosophyZero: 'Zero social pressure',
      contact: 'Contact',
      contactFeedback: 'Feedback',
      contactExplore: 'See examples',
      copyright: '© {year} PersonHub · All rights reserved',
      built: 'Built for makers, not for algorithms.'
    }
  },
  profile: {
    nav: {
      cta: 'Build my page',
      preview: 'Previewing'
    },
    footer: {
      buildLink: 'Build my page with PersonHub →',
      madeBy: 'Made with PersonHub',
      fallbackSubtitle: 'Personal Hub'
    },
    toc: {
      fabAria: 'Open page directory',
      button: 'Index',
      title: 'Page directory',
      backTop: 'Back to top ↑'
    },
    drawer: {
      experience: 'Experience',
      works: 'Work / Projects',
      link: 'Visit project ↗',
      close: 'Close'
    },
    chapter: {
      intro: 'Intro'
    },
    motionPreview: {
      title: 'Motion preview',
      hint: 'Switch between Pro motion schemes',
      collapse: 'Collapse',
      expand: 'Expand motion schemes'
    },
    hero: {
      works: 'See my work',
      contact: 'Contact me',
      scroll: 'Scroll down',
      scrollAria: 'Scroll down'
    },
    about: {
      kicker: 'About',
      title: 'Hi, I’m {name}.',
      factsTitle: 'Now / NOW',
      role: 'Role',
      location: 'Location',
      recent: 'Currently working on',
      contact: 'Contact'
    },
    showcase: {
      experienceLabel: 'Experience',
      worksLabel: 'Work / Projects',
      experienceHeading: 'Every step counts.',
      experienceLead: 'From collaborations to going independent, these experiences shaped how I see things. Click a card for the full story.',
      worksHeading: 'Some work I want to be seen.',
      worksLead: 'Every project starts with a concrete question. Click a card to learn about the thinking and the outcome.',
      more: 'View details',
      empty: 'Nothing here yet. Add content in Studio.',
      storyHint: 'Keep scrolling to explore the work →',
      storyProgress: '{current} / {total}'
    },
    links: {
      kicker: 'Links',
      heading: 'Find me in these places.',
      lead: 'Bring your digital identities scattered across platforms into one entrance. Click to jump — no follow or friend request needed.',
      pending: 'Link pending',
      empty: 'No links yet. Add some in Studio.'
    },
    interests: {
      kicker: 'Interests',
      heading: 'Beyond work, I also love these.',
      lead: 'Interests are not decorations on a résumé. They shape how I feel the world and make choices.',
      radarTitle: 'Interest map / INTEREST MAP',
      radarAria: 'Interest distribution radar chart',
      empty: 'No interest tags yet. Add some in Studio.'
    },
    contact: {
      kicker: 'Contact',
      heading: 'If you’d like to talk, write to me.',
      lead: 'No instant messaging and no online status here. Email is my favorite way to talk, and I usually reply within two days.',
      copied: 'Copied',
      copy: 'Click to copy',
      reach: 'Click to contact',
      empty: 'No public contact details right now.',
      ctaTitle: 'A project, a collaboration, or just want to say hi?',
      ctaSub: 'A short email works better than any instant message.',
      ctaButton: 'Write an email →'
    }
  },
  studio: {
    namePlaceholder: 'Untitled page',
    accountSettings: 'Account settings',
    logout: 'Sign out',
    view: 'View page ↗',
    publish: 'Publish',
    publishing: 'Publishing…',
    tabs: {
      content: 'Content',
      theme: 'Theme',
      motion: 'Motion',
      settings: 'Settings'
    },
    devices: {
      desktop: 'Desktop',
      tablet: 'Tablet',
      mobile: 'Mobile'
    },
    divideLabel: 'Editing · {label}',
    draftFoot: 'Draft saved locally · Published to the cloud',
    preview: {
      title: 'Live page preview',
      placeholder: 'yourname',
      open: 'Open in new window ↗'
    },
    save: {
      saving: 'Saving…',
      saved: 'Auto-saved {time}',
      idle: 'Edits are saved automatically'
    },
    toast: {
      published: 'Published to the cloud. Page link copied.',
      publishFailed: 'Publish failed: check the backend service or Cloudflare KV binding',
      exported: 'Current page JSON exported',
      resetSynced: 'Reset and synced to the cloud',
      resetLocal: 'Local content reset. Publish to sync to the cloud.'
    },
    confirm: {
      reset: 'Reset all edits? This will clear everything on the current page.',
      logout: 'Sign out now? Unpublished drafts will stay on this device.'
    },
    loading: 'Loading Studio…'
  },
  editors: {
    blockList: {
      title: 'Page sections',
      hint: 'Drag to reorder · Click to edit',
      hidden: 'Hidden',
      showAria: 'Show section',
      hideAria: 'Hide section'
    },
    hero: {
      heading: 'Hero',
      tip: 'The first screen visitors see. One sentence about who you are and what you do beats a pile of titles.',
      name: 'Name',
      namePlaceholder: 'Your name',
      tagline: 'One-line statement',
      taglineHint: 'Up to 80 characters',
      taglinePlaceholder: 'Introduce yourself in a sentence you’d enjoy reading again',
      subtitle: 'Subtitle / current role',
      subtitlePlaceholder: 'e.g. Independent brand designer · Shanghai',
      avatar: 'Avatar image',
      avatarHint: 'Leave empty to use the gradient avatar',
      avatarGradient: 'Avatar gradient',
      avatarGradientAria: 'Choose avatar gradient',
      coverType: 'Hero background type',
      coverGradientOption: 'Gradient',
      coverImageOption: 'Image',
      coverImage: 'Background image',
      coverImageHint: 'Landscape images work best',
      coverGradient: 'Background gradient',
      coverGradientAria: 'Choose background gradient',
      overlay: 'Dark overlay'
    },
    about: {
      heading: 'About',
      tip: 'Keep it under 500 characters. Supports **bold**, *italic*, [links](https://) and “- ” bullet lists.',
      bold: 'Bold',
      italic: 'Italic',
      link: 'Link',
      list: 'List',
      boldPlaceholder: 'bold text',
      italicPlaceholder: 'italic text',
      linkPlaceholder: 'link text',
      listPlaceholder: 'list item',
      placeholder: 'Describe your experience, what you care about, and what you want people to remember.'
    },
    showcase: {
      experienceLabel: 'Experience',
      worksLabel: 'Work',
      tip: 'The free plan shows up to {limit} {label} items; upgrade for unlimited. Click an item to expand, use ↑ ↓ to reorder.',
      newExperience: 'New experience',
      newWorks: 'New work',
      unnamed: 'Untitled',
      edit: 'Edit',
      collapse: 'Collapse',
      title: 'Title',
      titlePlaceholder: 'Project / role name',
      subtitle: 'Subtitle / role',
      subtitlePlaceholder: 'e.g. Founder / Visual design',
      period: 'Period',
      periodPlaceholder: '2024 or 2021 — present',
      tag: 'Tag',
      tagPlaceholder: 'e.g. Brand design',
      description: 'Short description',
      descriptionPlaceholder: 'Say what it is in one sentence.',
      detail: 'Details',
      detailPlaceholder: 'Add background, your role, key process and outcome.',
      link: 'External link',
      linkPlaceholder: 'https://...',
      cover: 'Cover image',
      coverHint: 'Leave empty to use the gradient cover',
      gradient: 'Cover gradient',
      gradientAria: 'Choose cover gradient',
      limitReached: 'Free plan limit reached ({limit})',
      add: '＋ Add {label}'
    },
    links: {
      heading: 'Links',
      count: '{count} links',
      tip: 'Gather social media, personal sites, shops and contact methods into one entrance. The free plan allows unlimited links.',
      unnamed: 'Untitled link',
      platform: 'Platform',
      label: 'Display name',
      labelPlaceholder: 'e.g. Xiaohongshu · Design notes',
      url: 'URL',
      color: 'Icon color',
      add: '＋ Add link',
      newLabel: 'New link'
    },
    interests: {
      heading: 'Interests',
      count: '{count} tags',
      tip: 'Weight affects both tag size and the interest radar. Color distinguishes different dimensions of interest.',
      ai: '✦ Generate tag suggestions with AI',
      aiNote: 'AI suggested {count} tags based on your content: {names}. You can still adjust names, colors and weights.',
      aiEmpty: 'No new suggestions for now. Try adding more to “About” or your work descriptions.',
      colorAria: 'Tag color',
      namePlaceholder: 'Tag name',
      add: '＋ Add tag',
      newName: 'New tag'
    },
    contact: {
      heading: 'Contact',
      counter: 'Show as needed',
      tip: 'No instant messaging, only low-pressure contact methods. Choose which channels to publish; disabled channels are hidden on your page.',
      email: 'Email',
      wechat: 'WeChat ID',
      phone: 'Phone',
      address: 'Address',
      emailPlaceholder: 'hello@example.com',
      wechatPlaceholder: 'your_wechat',
      phonePlaceholder: '138 0000 0000',
      addressPlaceholder: 'City · District',
      toggleAria: 'Toggle {label} visibility'
    },
    image: {
      uploadFailed: 'Upload failed, please try again',
      invalidType: 'Only JPG / PNG / WebP / GIF / AVIF are supported',
      tooLarge: 'Images must be under 5MB',
      loadFailed: 'Failed to load',
      notSet: 'Not set',
      urlPlaceholder: 'Paste an image URL, or click to upload',
      uploading: 'Uploading…',
      upload: 'Upload image',
      remove: 'Remove',
      hint: 'Supports JPG / PNG / WebP / GIF / AVIF, up to 5MB, stored on Cloudflare R2'
    },
    settings: {
      heading: 'Basic settings',
      version: 'v1 · Cloud storage',
      tip: 'The subdomain determines your page link. SEO info is written into the page title and meta description automatically.',
      address: 'Page address',
      addressHint: 'Linked to your account',
      addressLocked: 'The username is set at registration and cannot be changed here.',
      qr: {
        heading: 'Profile QR code',
        badge: 'Downloadable',
        alt: 'Profile QR code',
        desc: 'Put this QR code in your social bio, résumé, business card or poster — one scan opens your page.',
        generating: 'Generating…',
        download: 'Download PNG',
        downloaded: 'QR code downloaded',
        copy: 'Copy link',
        copied: 'Copied',
        hint: 'Downloads a 1024px image for print. The link works once your page is published.',
        failed: 'Generation failed, please retry'
      },
      seoTitle: 'SEO title',
      seoTitlePlaceholder: 'Name · Role',
      seoDesc: 'SEO description',
      seoDescPlaceholder: 'Describe your page in one or two sentences for search engines and share cards.',
      branding: 'Branding',
      removeBranding: 'Remove “Made with PersonHub” in the footer',
      brandingAria: 'Toggle branding',
      data: 'Data',
      export: 'Export JSON',
      reset: 'Reset demo data',
      saved: 'Draft saved locally · Last saved {time}',
      savedIdle: 'Draft saved locally. Click Publish to write it to the cloud.'
    },
    theme: {
      heading: 'Theme & style',
      tip: 'All adjustments apply to the preview on the right in real time. Start from a template, then fine-tune it.',
      basicTemplates: 'Basic themes',
      premiumTemplates: 'Premium themes',
      pro: 'PRO',
      proNote: 'Premium themes and layout variants · free to try during the beta. They will become subscription benefits when billing launches.',
      layout: 'Layout variants',
      curatedFonts: 'Curated font library',
      fontProNote: 'Curated fonts, brand font upload and custom CSS · free to try during the beta. They will become subscription benefits when billing launches.',
      brandFont: 'Brand font (WOFF2)',
      uploadFont: 'Upload WOFF2',
      uploading: 'Uploading…',
      removeFont: 'Remove',
      brandFontActive: 'Active',
      brandFontHint:
        'Please confirm you have the authorization / license to use this font before uploading, to avoid infringement. Applied automatically after upload. Only glyphs included in the font file are covered; missing characters fall back to system fonts. Publish to update the public page.',
      fontAuthLabel: 'I confirm I have the authorization / license to use this font for public display',
      fontAuthRequired: 'Please confirm font authorization before uploading',
      fontUploadFailed: 'Font upload failed, please retry',
      fontInvalidType: 'Only .woff2 font files are supported',
      fontInvalidFile: 'The browser could not decode this font. Please use a valid WOFF2 file',
      fontTooLarge: 'The font must be 10MB or smaller',
      fontSample: 'Aa Brand font sample 123',
      customCss: 'Custom CSS',
      customCssPlaceholder: '.hero-name {\n  letter-spacing: 0.04em;\n}\n\n.card {\n  border-radius: 20px;\n}',
      customCssHint: 'Only typography, color, border and spacing properties are allowed. Selectors are automatically scoped to .profile-root and sanitized again on save.',
      colors: 'Colors',
      primary: 'Primary',
      accent: 'Accent',
      text: 'Text',
      background: 'Background',
      fonts: 'Font',
      density: 'Density',
      radius: 'Radius'
    },
    motion: {
      heading: 'Motion pack',
      pro: 'PRO',
      tip: 'Give your page more rhythm. Every effect respects the system “reduce motion” setting.',
      proNote: 'Pro feature · free to try during the beta. It will become a subscription benefit when billing launches.',
      presetsLabel: 'Base presets',
      schemesLabel: 'Pro motion schemes',
      schemesTip: 'Five distinctive storytelling schemes. Click one to preview the effect instantly.',
      effectsLabel: 'Fine-tune effects',
      custom: 'Custom',
      presets: {
        none: { label: 'Off', desc: 'Stay static and load fastest' },
        subtle: { label: 'Subtle', desc: 'Scroll reveal and card lift' },
        cinematic: { label: 'Cinematic', desc: 'Intro curtain, parallax, text and cursor all on' },
        editorial: { label: 'Editorial', desc: 'Left-aligned headlines, wipe reveals and drawn lines' },
        neon: { label: 'Neon glitch', desc: 'Chromatic text, scanlines and a glowing cursor' },
        aurora: { label: 'Aurora', desc: 'Fluid glows drifting slowly with a soft breathing feel' },
        kinetic: { label: 'Kinetic type', desc: 'Marquee manifesto, springy headlines and horizontal work' }
      },
      effects: {
        scrollReveal: { label: 'Scroll reveal', hint: 'Sections fade and rise as they enter the viewport' },
        heroParallax: { label: 'Hero parallax', hint: 'The background drifts while scrolling, with ambient glow' },
        scrollStory: { label: 'Scroll story', hint: 'Pinned hero, horizontal work gallery and chapter counter' },
        textReveal: { label: 'Text reveal', hint: 'The hero name appears character by character, then the tagline' },
        hoverLift: { label: 'Hover lift', hint: 'Cards tilt in 3D with a moving highlight on hover' },
        introCurtain: { label: 'Intro curtain', hint: 'A short curtain reveal on the first visit' },
        cursorFollow: { label: 'Cursor follow', hint: 'A custom cursor on desktop that expands over links' }
      }
    }
  },
  auth: {
    login: {
      brandEyebrow: 'PERSONHUB ACCOUNT',
      brandTitleLine1: 'After signing in,',
      brandTitleLine2: 'keep building your page.',
      brandDesc: 'Your page, drafts and account are safely linked together. Sign in on another device and pick up where you left off.',
      point1: 'Email sign-up and sign-in',
      point2: 'Change your password anytime',
      point3: 'Manage and publish your personal page',
      brandFoot: 'One link to show all of you.',
      kicker: 'Welcome back',
      heading: 'Welcome back',
      desc: 'Sign in with your registered email to continue editing your page in Studio.',
      email: 'Email',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      missing: 'Please enter your email and password',
      submitting: 'Signing in…',
      submit: 'Sign in',
      switchText: 'No account yet?',
      switchLink: 'Sign up free',
      note: 'By signing in you agree to PersonHub’s account terms. Passwords are stored only as encrypted hashes.'
    },
    register: {
      brandEyebrow: 'CREATE YOUR ACCOUNT',
      brandTitleLine1: 'One account,',
      brandTitleLine2: 'one link of your own.',
      brandDesc: 'After signing up you get your own page address, using modular sections to gather experience, work, links and contact details.',
      point1: 'Email sign-up, no phone number needed',
      point2: 'Your own page address /u/yourname',
      point3: 'Change your password and page anytime',
      brandFoot: 'One link to show all of you.',
      kicker: 'Get started',
      heading: 'Create account',
      desc: 'Enter your email and set a password to start building your personal page.',
      email: 'Email',
      username: 'Username',
      usernameHint: 'For your page address',
      name: 'Display name',
      namePlaceholder: 'Your name',
      password: 'Password',
      passwordHint: 'At least 8 characters',
      passwordPlaceholder: 'Set a sign-in password',
      confirm: 'Confirm password',
      confirmPlaceholder: 'Enter your password again',
      invalidEmail: 'Please enter a valid email address',
      invalidUsername: 'Username must be 1-24 lowercase letters, numbers or hyphens',
      shortPassword: 'Password must be at least 8 characters',
      mismatch: 'The two passwords do not match',
      submitting: 'Creating…',
      submit: 'Create account',
      switchText: 'Already have an account?',
      switchLink: 'Sign in',
    },
    account: {
      navHome: 'Home',
      navStudio: 'Studio',
      logout: 'Sign out',
      eyebrow: 'Account center',
      greeting: 'Hi, {name}',
      desc: 'Manage your account details and password here, or head back to Studio to update your personal page anytime.',
      info: 'Account info',
      loggedIn: 'Signed in',
      email: 'Email',
      username: 'Username',
      homepage: 'Page address',
      joined: 'Joined',
      manage: 'Manage my page',
      view: 'View page ↗',
      changePassword: 'Change password',
      passwordTip: 'Use the new password next time you sign in. Your current session stays valid.',
      currentPassword: 'Current password',
      currentPasswordPlaceholder: 'Enter your current password',
      newPassword: 'New password',
      newPasswordHint: 'At least 8 characters',
      newPasswordPlaceholder: 'Set a new password',
      confirmPassword: 'Confirm new password',
      confirmPasswordPlaceholder: 'Enter the new password again',
      update: 'Update password',
      updating: 'Updating…',
      missingCurrent: 'Please enter your current password',
      shortNew: 'New password must be at least 8 characters',
      mismatch: 'The two new passwords do not match',
      success: 'Password updated. Use the new password next time you sign in.'
    },
    genericError: 'Something went wrong, please try again'
  }
}

export default en
