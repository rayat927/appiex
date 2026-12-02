// Generates the project case-study pages from the shared case-studies.html shell.
//   node scripts/build-case-studies.mjs
// Watch24 BD stays at /case-studies (its long-standing URL); every other project
// gets /case-studies/<slug>. Each page uses ONE interface image, placed mid-page.
// Copy rule: describe what was built. Do not add unverified metrics here.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const shellPath = path.join(root, 'case-studies.html');
const shell = fs.readFileSync(shellPath, 'utf8');

const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SITE = 'https://appiex.com';

export const projects = [
  {
    slug: 'ismail-ai', anchor: 'ismail-ai', name: 'Ismail AI', heading: 'ISMAIL AI',
    title: 'Ismail AI Voice-Controlled AI Agent Case Study | Appiex',
    description: 'How Appiex built Ismail AI, a voice-controlled AI agent and command center where admins and project managers run research, sales, team and messaging tasks by speaking.',
    tagline: 'A voice-controlled AI agent: one command center where the whole business is run by speaking',
    label: 'AI VOICE AGENT', live: 'https://ismail-ai-zeta.vercel.app/', liveLabel: 'Open Agent',
    image: '/assets/projects/ismail-ai/interface.webp', imageW: 1600, imageH: 720,
    imageAlt: 'Ismail AI command center: a central AI agent connected to Research, Team, Sales, Web Chat, Phones, Text, WhatsApp and Email modules with a voice command bar',
    challenge: [
      'Founders and project managers work across too many tools: a CRM for leads, WhatsApp and email for customers, task boards for the team and separate dashboards for numbers. Every small action means opening another app, finding the right screen and clicking through menus.',
      'Ismail AI was built to remove that friction. Instead of navigating software, the operator talks to a single AI agent. One spoken command, in English or Bangla, is enough to start a project, pull up analytics, schedule a meeting or prepare a report.',
    ],
    tiles: [
      ['Product', 'AI agent with a voice-first command center', true],
      ['How it is controlled', 'Voice commands in English &amp; Bangla, with typed input as a fallback'],
      ['Connected modules', 'Research · Team · Sales · Web Chat · Phones · Text · WhatsApp · Email'],
      ['Quick commands', 'Create a project · Show analytics · Schedule a meeting · Generate report'],
      ['Built for', 'Business admins and project managers'],
      ['Technology', 'SvelteKit · voice input · Vercel', true],
    ],
    sections: [
      {
        h2: 'Everything controlled by voice', h3: 'Speak the task.<br class="-gxs"> The agent does the routing.',
        body: [
          'The heart of the product is the AI agent in the middle of the command center. The operator taps the microphone and says what they need. "Create a project", "show analytics", "schedule a meeting" or "generate report". The agent interprets the request and takes the user to the right workflow, so nobody has to remember where a feature lives.',
          'Commands work in both English and বাংলা, which matters for teams in Bangladesh that switch languages naturally during the working day.',
        ],
      },
      {
        h2: 'One command center for the business', h3: 'Eight modules,<br class="-gxs"> one point of control',
        body: [
          'Research, Team, Sales, Web Chat, Phones, Text, WhatsApp and Email sit around the agent as connected modules, each labelled with what it handles: explore and analyze, manage and assign, leads and revenue, campaigns and growth, budgets and reports, write and publish, broadcast and chat, build and monitor.',
          'Status indicators for role, language, sound and system health stay visible at the top, so an admin always knows which mode the agent is in before giving the next instruction.',
        ],
      },
    ],
    service: ['/ai-automation', 'Discuss an AI agent for your business'],
  },
  {
    slug: '', anchor: 'watch24', name: 'Watch24 BD', heading: 'WATCH 24 BD',
    title: 'Watch24 BD Ecommerce Development Case Study | Appiex',
    description: 'Review the Watch24 BD ecommerce development case study, including website experience, product browsing and project decisions from the Appiex portfolio.',
    tagline: "Authentic Swiss &amp; Japanese horology: engineering Bangladesh's premier luxury watch platform",
    label: '100% AUTHENTIC RETAILER', live: 'https://www.watch24bd.com/', liveLabel: 'Visit Store',
    image: '/assets/projects/watch24/interface.webp', imageW: 1600, imageH: 900,
    imageAlt: 'Watch24 BD storefront homepage with hero watch photography, brand strip and featured watches',
    challenge: [
      'WATCH 24 BD needed far more than a conventional digital storefront. As a retailer of genuine Tissot, Seiko, Casio, Orient and G-Shock timepieces, the goal was a high-trust store that connects the brand’s physical showrooms in Dhaka with a seamless digital checkout.',
      'The core challenge was presenting a large catalogue of authentic watches across automatic, quartz, solar and mechanical movements, while supporting EMI financing through SSLCOMMERZ, official warranty information and showroom inventory.',
    ],
    tiles: [
      ['Project', 'Luxury watch ecommerce platform', true],
      ['Technology Stack', 'Next.js · Cloudinary CDN · SSLCOMMERZ · GSAP · Lenis'],
      ['Audience', 'Watch collectors, luxury enthusiasts, corporate gifting'],
      ['Omnichannel', 'Dhaka showrooms plus nationwide delivery'],
      ['Catalogue', 'Swiss, Japanese &amp; heritage watch brands'],
      ['Payments', 'SSLCOMMERZ with EMI options', true],
    ],
    sections: [
      {
        h2: 'Platform Architecture', h3: 'Horological precision &amp; trust',
        body: [
          'The platform serves a wide range of buyers, from entry-level Casio pieces to Tissot PRX Powermatic 80 and Seiko Presage models. Built around precision, provenance and collector confidence, every product page focuses on authenticity and clear specifications.',
          'Faceted filtering by movement (Automatic, Quartz, Mechanical, Solar), dial colour, case diameter, crystal and water resistance helps buyers narrow the catalogue to their signature piece quickly.',
        ],
      },
      {
        h2: 'Curated for collectors and enthusiasts', h3: 'Engineered for<br class="-gxs"> horological discovery',
        body: [
          'We re-architected the discovery journey with dedicated brand hubs for Tissot, Seiko, Casio, Orient, Citizen and Fossil. Live search with instant autocomplete and EMI estimation on product pages give buyers the information they need before checkout.',
        ],
      },
    ],
    service: ['/ecommerce-development', 'Discuss a similar ecommerce project'],
  },
  {
    slug: 'peoplentech', anchor: 'peoplentech', name: 'Peoplentech', heading: 'PEOPLENTECH',
    title: 'Peoplentech EdTech Platform Development Case Study | Appiex',
    description: 'How Appiex designed and developed Peoplentech, an AI and modern-tech career learning platform with course discovery, masterclasses, live labs and verified certificates.',
    tagline: 'A career learning platform for AI &amp; modern tech skills, from course discovery to verified certificates',
    label: 'EDTECH PLATFORM', live: 'https://peoplentech.online/', liveLabel: 'Visit Platform',
    image: '/assets/projects/peoplentech/interface.webp', imageW: 1600, imageH: 900,
    imageAlt: 'Peoplentech homepage with course search, enrollment call to action and AI learning hero',
    challenge: [
      'Peoplentech wanted to move career-focused learners from interest to enrollment faster. Learners needed to find the right AI or full-stack track quickly, understand how the training works and trust the certificate at the end.',
      'The platform had to bring courses, bundles, workshops and a blog together in one clear experience that works equally well on mobile.',
    ],
    tiles: [
      ['Project', 'AI &amp; modern tech EdTech platform', true],
      ['Technology Stack', 'React · TypeScript · Tailwind CSS · Node.js · Cloudflare'],
      ['Learning formats', 'Masterclasses, live labs, workshops and bundles'],
      ['Discovery', 'Site-wide course search with popular-topic shortcuts'],
      ['Credential', 'Verifiable digital certificates'],
      ['Audience', 'Students and professionals upskilling for tech careers', true],
    ],
    sections: [
      {
        h2: 'Platform Architecture', h3: 'From search<br class="-gxs"> to enrollment',
        body: [
          'Search sits at the centre of the experience: learners can type what they want to learn or tap popular topics such as Claude Code, ChatGPT, Cursor AI, Next.js and full-stack development. Courses, bundles and workshops each have a dedicated path, and enrollment is always one click away.',
          'A free demo route lets hesitant learners preview the teaching style before they commit.',
        ],
      },
      {
        h2: 'Built for trust', h3: 'Clear outcomes,<br class="-gxs"> verified credentials',
        body: [
          'Course pages explain the hands-on projects, live lab support and certificate a learner receives, so the value of each track is clear before payment. The interface keeps the brand bright and approachable while staying focused on the enrollment journey.',
        ],
      },
    ],
    service: ['/web-development', 'Discuss a similar platform'],
  },
  {
    slug: 'libas-nafs', anchor: 'libas-nafs', name: 'Libas &amp; Nafs', heading: 'LIBAS &amp; NAFS',
    title: 'Libas & Nafs Fashion Ecommerce Case Study | Appiex',
    description: 'How Appiex built Libas & Nafs, an editorial fashion and lifestyle storefront with lookbooks, size guidance, courier integration and WhatsApp ordering.',
    tagline: 'An editorial fashion boutique where storytelling, sizing and ordering work together',
    label: 'FASHION ECOMMERCE', live: 'https://libas-nafs.vercel.app/', liveLabel: 'Visit Store',
    image: '/assets/projects/libas-nafs/interface.webp', imageW: 1600, imageH: 900,
    imageAlt: 'Libas & Nafs storefront with full-screen editorial video hero and minimal navigation',
    challenge: [
      'Libas &amp; Nafs needed an online store that feels like a boutique rather than a catalogue. The brand depends on atmosphere and storytelling, yet shoppers still need fast answers about size, fabric and delivery.',
      'The challenge was to combine an editorial, video-led look with practical ecommerce: variant selection, courier dispatch and a quick ordering route for customers who prefer to chat.',
    ],
    tiles: [
      ['Project', 'Editorial fashion &amp; lifestyle storefront', true],
      ['Technology Stack', 'Next.js 14 · Tailwind CSS · PostgreSQL · Cloudflare CDN'],
      ['Merchandising', 'Lookbooks with CAP, Women and Men collections'],
      ['Sizing', 'Size and fabric guidance on product pages'],
      ['Fulfilment', 'Pathao and Steadfast courier integration'],
      ['Ordering', 'Cart checkout plus one-click WhatsApp ordering', true],
    ],
    sections: [
      {
        h2: 'Platform Architecture', h3: 'Editorial first,<br class="-gxs"> commerce underneath',
        body: [
          'A full-screen video hero and minimal navigation set the tone, while search, wishlist, account and cart stay one tap away. Product pages use fluid size-variant selectors and high-definition imagery so shoppers can decide without leaving the page.',
          'Orders connect to courier dispatch through webhooks, reducing manual copy-and-paste work for the operations team.',
        ],
      },
      {
        h2: 'Designed for how customers buy', h3: 'Checkout or chat,<br class="-gxs"> the customer chooses',
        body: [
          'Many fashion customers in Bangladesh still prefer to confirm an order in conversation. Alongside the standard checkout, a WhatsApp ordering route sends the product details straight into a chat, so the sale is never lost to friction.',
        ],
      },
    ],
    service: ['/ecommerce-development', 'Discuss a similar ecommerce project'],
  },
  {
    slug: 'mamun-wifi', anchor: 'mamun-wifi', name: 'Mamun WiFi', heading: 'MAMUN WIFI',
    title: 'Mamun WiFi ISP Website & Billing Portal Case Study | Appiex',
    description: 'How Appiex built the Mamun WiFi ISP website and customer portal with Bangla-first navigation, package pages, speed test, bill payment and new-connection requests.',
    tagline: 'A Bangla-first ISP website and customer portal for packages, payments and new connections',
    label: 'ISP SOFTWARE', live: 'https://mamun-wifi-isp.vercel.app/', liveLabel: 'Visit Portal',
    image: '/assets/projects/mamun-wifi/interface.webp', imageW: 1600, imageH: 900,
    imageAlt: 'Mamun WiFi homepage with Bangla navigation, bill payment and new connection buttons and a Wi-Fi 6 router hero',
    challenge: [
      'Local internet service providers handle a constant stream of routine requests: which package to choose, how to pay this month’s bill, how fast the line really is, and how to get connected. Most of it arrives by phone.',
      'Mamun WiFi needed a website that answers those questions in Bangla and lets subscribers act on their own, while the back office automates billing and bandwidth management.',
    ],
    tiles: [
      ['Project', 'ISP website, customer portal &amp; billing automation', true],
      ['Technology Stack', 'Next.js · Node.js · MikroTik API · PostgreSQL · Redis'],
      ['Customer actions', 'Packages · Speed test · Bill payment · New connection'],
      ['Payments', 'bKash &amp; Nagad payment automation'],
      ['Network', 'MikroTik RouterOS queue provisioning'],
      ['Language', 'Bangla-first interface', true],
    ],
    sections: [
      {
        h2: 'Platform Architecture', h3: 'Self-service<br class="-gxs"> for subscribers',
        body: [
          'The navigation is written in Bangla and built around the four things subscribers do most: compare packages, test their speed, pay a bill and request a new connection. A device gallery lets customers browse routers and equipment in the same place.',
          'Behind the website, billing connects to bKash and Nagad payment webhooks and to MikroTik RouterOS for bandwidth queue provisioning, with SMS alerts for account events.',
        ],
      },
      {
        h2: 'Built for a local ISP', h3: 'Fewer calls,<br class="-gxs"> faster payments',
        body: [
          'Every customer task that moves from a phone call to a self-service page frees the support team for real network issues. The visual style, with a bold Wi-Fi 6 hero and clear buttons, makes the brand feel modern and dependable.',
        ],
      },
    ],
    service: ['/isp-software-development', 'Discuss ISP software for your network'],
  },
  {
    slug: 'timedune', anchor: 'timedune', name: 'TimeDune', heading: 'TIMEDUNE',
    title: 'TimeDune Luxury Watch Store Case Study | Appiex',
    description: 'How Appiex designed TimeDune, a luxury Swiss and Japanese watch storefront with cinematic product storytelling, multi-filter browsing and a fast checkout.',
    tagline: 'A cinematic luxury watch storefront for Swiss &amp; Japanese timepiece curation',
    label: 'LUXURY WATCH ECOMMERCE', live: 'https://timedune.vercel.app/', liveLabel: 'Visit Store',
    image: '/assets/projects/timedune/interface.webp', imageW: 1600, imageH: 900,
    imageAlt: 'TimeDune storefront with a full-screen macro photograph of a chronograph watch and minimal navigation',
    challenge: [
      'Luxury watch buyers judge a store in seconds. TimeDune needed a storefront where the product photography leads, the brand feels premium, and the path from browsing to checkout stays short.',
      'The store also had to help buyers compare models across collections (couple, ladies and men) without overwhelming them with specification tables.',
    ],
    tiles: [
      ['Project', 'Luxury watch ecommerce storefront', true],
      ['Technology Stack', 'Next.js · Three.js · Tailwind CSS · Framer Motion'],
      ['Collections', 'Couple, Ladies and Men'],
      ['Browsing', 'Multi-filter engine with specification comparison'],
      ['Payments', 'Stripe &amp; bKash with an EMI calculator'],
      ['Experience', 'Full-screen cinematic product storytelling', true],
    ],
    sections: [
      {
        h2: 'Platform Architecture', h3: 'Product first,<br class="-gxs"> interface second',
        body: [
          'Full-screen macro photography and split-screen brand stories carry the experience, while navigation, search, account and cart stay quietly at the edges. Filters let buyers narrow by collection and specification, then compare models side by side.',
        ],
      },
      {
        h2: 'Designed to convert', h3: 'Short path<br class="-gxs"> to checkout',
        body: [
          'An EMI calculator shows monthly payments before checkout, and the cart is built to stay fast across devices so a buying decision is never interrupted.',
        ],
      },
    ],
    service: ['/ecommerce-development', 'Discuss a similar ecommerce project'],
  },
];

export const urlFor = (p) => (p.slug ? `/case-studies/${p.slug}` : '/case-studies');

const A = (cid) => `data-astro-cid-${cid}`;
const SCR = (id) => `<script type="module" src="/scripts/index.astro_astro_type_script_index_0_lang.${id}.js"></script>`;

function overview(sec) {
  return `
  <section class="OverviewSection" ${A('em637tx5')}>
    <div class="Container container -size-lg" ${A('em637tx5')}="true" data-astro-cid-7bogrbt7>
      <div class="header" ${A('em637tx5')}>
        <h2 ${A('em637tx5')}>${sec.h2}</h2>
      </div>
      <div class="divider" ${A('em637tx5')}>
        <div class="Divider" ${A('em637tx5')}="true" data-astro-cid-jqyytg4m></div>
      </div>
      <div class="grid" ${A('em637tx5')}>
        <div class="grid__col -left" ${A('em637tx5')}>
          <div class="caption" ${A('em637tx5')}>
            <h3 ${A('em637tx5')}="true">${sec.h3}</h3>
          </div>
        </div>
        <div class="grid__col -right" ${A('em637tx5')}>
          <div class="info" ${A('em637tx5')}>
            <div class="text" ${A('em637tx5')}>
${sec.body.map((t) => `              <p ${A('em637tx5')}>${t}</p>`).join('\n')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function body(p, next) {
  const tiles = p.tiles.map(([h, t, hi]) => `
        <div class="tile${hi ? ' -highlighted' : ''}" ${A('em637tx5')}>
          <div class="tile__head" ${A('em637tx5')}>
            <div class="tile__caption" ${A('em637tx5')}>
              <h3 ${A('em637tx5')}>${h}</h3>
            </div>
          </div>
          <div class="tile__text" ${A('em637tx5')}>
            <p ${A('em637tx5')}>${t}</p>
          </div>
        </div>`).join('');
  const plainName = p.name.replace(/&amp;/g, '&');
  return `<!-- 1. Tophead Section -->
  <section class="TopheadSection" ${A('yhlrtawi')}>
    <div class="Container container" ${A('yhlrtawi')}="true" data-astro-cid-7bogrbt7>
      <div class="grid" ${A('yhlrtawi')}>
        <div class="grid__col -left" ${A('yhlrtawi')}>
          <div class="header" ${A('yhlrtawi')}>
            <h1 ${A('yhlrtawi')}>${p.heading}</h1>
          </div>
          <div class="title" ${A('yhlrtawi')}>
            <h2 ${A('yhlrtawi')}="true">${p.tagline}</h2>
          </div>
        </div>
        <div class="grid__col -right" ${A('yhlrtawi')}>
          <div class="details" ${A('yhlrtawi')}>
            <div class="detail" ${A('yhlrtawi')}>
              <a href="${p.live}" target="_blank" rel="noopener" title="${esc(plainName)} live project" ${A('yhlrtawi')}>${p.label}</a>
            </div>
            <div class="detail" ${A('yhlrtawi')}>2026</div>
            <div class="detail" ${A('yhlrtawi')}>
              <a target="_blank" rel="noopener" href="${p.live}" ${A('yhlrtawi')}="true" data-astro-cid-s6shze65="true" class="CtaButton -size-xs -fill">
                <span class="border" data-astro-cid-s6shze65></span>
                <span class="ripple" data-astro-cid-s6shze65><span data-astro-cid-s6shze65></span></span>
                <span class="title" data-astro-cid-s6shze65><span data-text="${p.liveLabel}" data-astro-cid-s6shze65>${p.liveLabel}</span></span>
                <span class="icon" data-astro-cid-s6shze65>
                  <svg viewBox="0 0 16 16" data-astro-cid-s6shze65="true" data-astro-cid-nnxxpn6e="true">
                    <path fill="none" stroke="currentColor" stroke-width="2" d="M3 13 13 3m0 8.65V3H4.35" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${SCR('CUeB0S19')}

  <!-- 2. The Challenge -->
  <section class="OverviewSection" id="challenge" ${A('em637tx5')}>
    <div class="Container container -size-lg" ${A('em637tx5')}="true" data-astro-cid-7bogrbt7>
      <div class="grid" ${A('em637tx5')}>
        <div class="grid__col -left" ${A('em637tx5')}>
          <div class="caption" ${A('em637tx5')}>
            <h2 ${A('em637tx5')}="true">The challenge</h2>
          </div>
        </div>
        <div class="grid__col -right" ${A('em637tx5')}>
          <div class="info" ${A('em637tx5')}>
            <div class="text" ${A('em637tx5')}>
${p.challenge.map((t) => `              <p ${A('em637tx5')}>${t}</p>`).join('\n')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${SCR('CHWeNzN6')}

  <!-- 3. Project Summary -->
  <section class="OverviewSection" id="summary" ${A('em637tx5')}>
    <div class="Container container -size-lg" ${A('em637tx5')}="true" data-astro-cid-7bogrbt7>
      <div class="header" ${A('em637tx5')}>
        <h2 ${A('em637tx5')}>Project Summary</h2>
      </div>
      <div class="tiles" ${A('em637tx5')}>${tiles}
      </div>
    </div>
  </section>

  <!-- 4. The single interface image -->
  <section class="PreviewSection" ${A('u5y7bqyk')}>
    <div class="Container container" ${A('u5y7bqyk')}="true" data-astro-cid-7bogrbt7>
      <div class="main" ${A('u5y7bqyk')}>
        <div class="media" ${A('u5y7bqyk')}>
          <img src="${p.image}" width="${p.imageW}" height="${p.imageH}" loading="lazy" decoding="async" alt="${esc(p.imageAlt)}" style="width:100%;height:auto;object-fit:cover;" ${A('u5y7bqyk')}>
        </div>
      </div>
    </div>
  </section>
  ${SCR('XzcFPccV')}
${p.sections.map(overview).join('\n')}
  ${SCR('D09N7-0_')}

  <!-- Next case study -->
  <section class="NextcaseSection" ${A('b77owjp6')}>
    <a class="reel" href="${urlFor(next)}" aria-label="Next case study: ${esc(next.name.replace(/&amp;/g, '&'))}" ${A('b77owjp6')}>
      <div class="items" ${A('b77owjp6')}>
        <div class="item" ${A('b77owjp6')}>Next: ${next.name}</div>
      </div>
    </a>
  </section>
  ${SCR('DGXuUge2')}

  <section class="appiex-buyer-guides" id="case-study-evidence-boundaries" aria-labelledby="case-study-evidence-heading">
<div class="abg-shell">
<span class="abg-eyebrow">Project evidence and scope</span>
<h2 id="case-study-evidence-heading">How to assess this case study</h2>
<p class="abg-intro">This page documents an Appiex project and describes the product experience and implementation choices. Use the public project as one piece of evidence, and request scope-specific technical information before treating any outcome as proven.</p>
<div class="abg-grid">
<article class="abg-card"><h3>What you can examine</h3><p>Review the described experience and architecture, then open the <a href="${p.live}" target="_blank" rel="noopener noreferrer">live ${p.name} project</a>. The live project may have changed since the documented work.</p></article>
<article class="abg-card"><h3>What this page does not establish</h3><p>A page describing a project is not independently verified evidence of a specific conversion lift, Google ranking, revenue increase or loading-time threshold. Ask for a dated measurement and test method before using those numbers in a decision.</p></article>
<article class="abg-card"><h3>What to request for a similar build</h3><p>Ask for written requirements, technology and third-party dependency lists, acceptance tests, analytics responsibilities, code access, data security and a post-launch maintenance arrangement.</p></article>
</div>
<p class="abg-tip">See every project on the <a href="/projects">projects page</a>. Our <a href="/editorial-policy">editorial and corrections policy</a> explains the evidence standard used for published claims.</p>
<div class="abg-actions"><a class="abg-button" href="${p.service[0]}">${p.service[1]}</a><a href="/start-project">Tell us about your project</a></div>
</div>
</section>
`;
}

function head(html, p) {
  const url = SITE + urlFor(p);
  const img = SITE + p.image;
  const t = esc(p.title), d = esc(p.description);
  const ld = JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${p.name.replace(/&amp;/g, '&')} case study`, description: p.description, url, image: img, creator: { '@type': 'Organization', name: 'Appiex', url: SITE + '/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: SITE + '/projects' },
      { '@type': 'ListItem', position: 3, name: `${p.name.replace(/&amp;/g, '&')} Case Study`, item: url },
    ] },
  ]);
  const rep = (re, val) => { if (!re.test(html)) throw new Error(`head pattern missing: ${re}`); html = html.replace(re, val); };
  rep(/<title>[^<]*<\/title>/, `<title>${t}</title>`);
  rep(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${d}">`);
  rep(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${t}">`);
  rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${d}">`);
  rep(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`);
  rep(/<meta name="twitter:url" content="[^"]*">/, `<meta name="twitter:url" content="${url}">`);
  rep(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${t}">`);
  rep(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${d}">`);
  rep(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${img}">`);
  rep(/<meta name="apple-mobile-web-app-title" content="[^"]*">/, `<meta name="apple-mobile-web-app-title" content="${esc(p.name.replace(/&amp;/g, '&'))} | Appiex Case Studies">`);
  rep(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${ld}</script>`);
  return html;
}

const START = '<!-- 1. Tophead Section -->';
const END = '<footer id="footer"';
const s = shell.indexOf(START), e = shell.indexOf(END);
if (s < 0 || e < 0 || e < s) throw new Error('case-studies.html shell markers not found');
const pre = shell.slice(0, s), post = shell.slice(e);

// Root-relative asset paths so the same shell works at /case-studies/<slug>.
const absolutize = (h) => h
  .replace(/(\s(?:src|href|poster)=")\.\/(?=[\w-])/g, '$1/')
  .replace(/(\ssrcset="[^"]*)/g, (m) => m.replace(/(^|[\s,"])\.\/(?=[\w-])/g, '$1/'))
  .replace(/url\((['"]?)\.\/(?=[\w-])/g, 'url($1/');

fs.mkdirSync(path.join(root, 'case-studies'), { recursive: true });
projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length];
  let html = head(pre, p) + body(p, next) + post;
  html = html.replace(/<main class="View" id="[^"]*"/, `<main class="View" id="${p.anchor}"`);
  html = absolutize(html);
  const out = p.slug ? path.join(root, 'case-studies', `${p.slug}.html`) : shellPath;
  fs.writeFileSync(out, html);
  console.log('wrote', path.relative(root, out), '->', urlFor(p));
});
