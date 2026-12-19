import {
  CUSTOM_SERVICES,
  LEATHER_FINISHES,
  PRODUCTS,
  STUDIO_INFO,
  TESTIMONIALS,
} from '../data/catalog';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function imageUrlToDataUri(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) return url;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : url);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

export async function downloadStandaloneSingleFileHtml(): Promise<void> {
  const embeddedImages = await Promise.all(
    PRODUCTS.map(async (product) => ({
      id: product.id,
      dataUri: await imageUrlToDataUri(product.image),
    }))
  );

  const imageMap = new Map(embeddedImages.map((entry) => [entry.id, entry.dataUri]));

  const heroPrimaryImg = imageMap.get('trinity-messenger-satchel') || PRODUCTS[1].image;
  const heroSecondaryImg = imageMap.get('distillery-chelsea-boot') || PRODUCTS[4].image;

  const productsJson = JSON.stringify(
    PRODUCTS.map((p) => ({
      ...p,
      image: imageMap.get(p.id) || p.image,
    }))
  ).replace(/</g, '\\u003c');

  const servicesRowsHtml = CUSTOM_SERVICES.map(
    (s) => `
      <tr>
        <td data-label="Service"><strong>${escapeHtml(s.service)}</strong></td>
        <td data-label="Included Craftsmanship">${escapeHtml(s.details)}</td>
        <td data-label="Turnaround" class="num">${escapeHtml(s.turnaround)}</td>
        <td data-label="Starting Price" class="num price-cell">${escapeHtml(s.price)}</td>
        <td class="action-cell">
          <button type="button" class="text-btn" onclick="selectInquiryItem('${escapeHtml(s.service)}')">Request</button>
        </td>
      </tr>`
  ).join('');

  const testimonialsHtml = TESTIMONIALS.map(
    (t) => `
      <article class="review-card">
        <p class="review-quote">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
        <div class="review-meta">
          <p class="review-author">${escapeHtml(t.author)}</p>
          <p class="review-sub">${escapeHtml(t.role)} &middot; ${escapeHtml(t.neighborhood)}</p>
          <p class="review-item">${escapeHtml(t.itemOwned)} &middot; ${escapeHtml(t.yearsOwned)}</p>
        </div>
      </article>`
  ).join('');

  const selectOptionsHtml = [
    ...PRODUCTS.map(
      (p) => `<option value="${escapeHtml(p.name)} ($${p.price} CAD)">${escapeHtml(p.name)} — $${p.price} CAD</option>`
    ),
    ...CUSTOM_SERVICES.map(
      (s) => `<option value="Custom Service: ${escapeHtml(s.service)}">${escapeHtml(s.service)} (${escapeHtml(s.price)})</option>`
    ),
  ].join('');

  const finishOptionsHtml = LEATHER_FINISHES.map(
    (f) => `<option value="${escapeHtml(f.name)}">${escapeHtml(f.name)}</option>`
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(STUDIO_INFO.brand)} — Toronto Leather Goods &amp; Footwear</title>
  <meta name="description" content="Real leather, hand-stitched, built for life. Handcrafted full-grain leather bags, Goodyear-welted footwear, and bespoke leathercraft in Toronto." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --canvas: #F8F4EE;
      --surface: #FCF9F5;
      --espresso: #231812;
      --espresso-soft: #2B1E17;
      --bark: #5A463A;
      --umber: #7C685B;
      --line: #E3D9CC;
      --accent: #7A3E1D;
      --accent-hover: #5E2E14;
      --cream-ink: #F5EFE6;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif; background: var(--canvas); color: var(--espresso); }
    body { line-height: 1.6; -webkit-font-smoothing: antialiased; }
    h1, h2, h3, .serif { font-family: "Cormorant Garamond", Georgia, serif; }
    a { color: inherit; text-decoration: none; }
    img { display: block; max-width: 100%; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .num { font-variant-numeric: tabular-nums; }

    /* Header */
    header { position: sticky; top: 0; z-index: 40; background: rgba(248, 244, 238, 0.94); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
    .nav-row { height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 32px; }
    .brand { font-family: "Cormorant Garamond", Georgia, serif; font-size: 1.4rem; font-weight: 700; white-space: nowrap; flex-shrink: 0; }
    .nav-links { display: flex; align-items: center; gap: 28px; font-size: 0.9rem; color: var(--bark); }
    .nav-links a { white-space: nowrap; border-bottom: 1px solid transparent; padding-bottom: 2px; transition: color 0.18s ease, border-color 0.18s ease; }
    .nav-links a:hover { color: var(--espresso); border-color: var(--accent); }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 11px 22px; font-size: 0.875rem; font-weight: 500; white-space: nowrap; border: 1px solid transparent; cursor: pointer; transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease; font-family: inherit; }
    .btn-primary { background: var(--accent); color: var(--surface); }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-outline { background: transparent; color: var(--espresso); border-color: rgba(35, 24, 18, 0.25); }
    .btn-outline:hover { border-color: var(--espresso); }
    .menu-toggle { display: none; background: transparent; border: 1px solid var(--line); padding: 10px 14px; font-size: 0.85rem; color: var(--espresso); cursor: pointer; }
    .mobile-menu { display: none; border-top: 1px solid var(--line); background: var(--surface); padding: 16px 24px 20px; }
    .mobile-menu.open { display: flex; flex-direction: column; gap: 14px; }

    /* Hero */
    .hero { padding: 56px 0 40px; }
    .hero-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 48px; align-items: stretch; }
    .hero-copy { display: flex; flex-direction: column; justify-content: center; }
    .kicker { font-size: 0.8rem; color: var(--umber); margin-bottom: 14px; }
    .hero h1 { font-size: clamp(2.5rem, 4.4vw, 3.85rem); line-height: 1.05; font-weight: 600; text-wrap: balance; margin-bottom: 20px; }
    .hero p.lead { color: var(--bark); font-size: 1rem; max-width: 48ch; margin-bottom: 28px; }
    .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 20px; }
    .hero-diptych { display: grid; grid-template-columns: 7fr 5fr; gap: 16px; min-height: 440px; }
    .hero-frame { background: #EFE7DC; overflow: hidden; border: 1px solid var(--line); }
    .hero-frame img { width: 100%; height: 100%; object-fit: cover; }
    .standards { margin-top: 48px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; padding: 24px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .standard-title { font-family: "Cormorant Garamond", Georgia, serif; font-size: 1.35rem; font-weight: 600; }
    .standard-sub { font-size: 0.82rem; color: var(--umber); margin-top: 2px; }

    /* Collection */
    section.band { padding: 84px 0; }
    .section-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 40px; }
    .section-head h2 { font-size: clamp(2rem, 3.2vw, 2.85rem); line-height: 1.1; font-weight: 600; }
    .section-sub { color: var(--bark); font-size: 0.95rem; margin-top: 8px; max-width: 54ch; }
    .filter-bar { display: inline-flex; gap: 4px; padding: 4px; background: #EFE7DC; border: 1px solid var(--line); }
    .filter-btn { border: none; background: transparent; padding: 8px 16px; font-size: 0.82rem; font-weight: 500; color: var(--bark); cursor: pointer; font-family: inherit; transition: background 0.18s ease, color 0.18s ease; }
    .filter-btn.active { background: var(--surface); color: var(--espresso); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
    .product-card { background: var(--surface); border: 1px solid var(--line); display: flex; flex-direction: column; transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .product-card:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(35, 24, 18, 0.08); }
    .product-img-wrap { aspect-ratio: 4 / 3; overflow: hidden; background: #EFE7DC; }
    .product-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .product-card:hover .product-img-wrap img { transform: scale(1.03); }
    .product-body { padding: 20px 22px 22px; display: flex; flex-direction: column; flex: 1; }
    .product-meta { font-size: 0.78rem; color: var(--umber); margin-bottom: 6px; }
    .product-title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
    .product-title-row h3 { font-size: 1.4rem; font-weight: 600; line-height: 1.2; }
    .product-price { font-weight: 600; font-size: 0.98rem; white-space: nowrap; }
    .product-spec { font-size: 0.84rem; color: var(--bark); margin-top: 8px; flex: 1; }
    .product-actions { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); }
    .text-btn { background: none; border: none; color: var(--accent); font-weight: 600; font-size: 0.84rem; cursor: pointer; font-family: inherit; padding: 4px 0; border-bottom: 1px solid transparent; }
    .text-btn:hover { border-color: var(--accent); }

    /* Story */
    .story-band { background: var(--espresso); color: var(--cream-ink); padding: 88px 0; }
    .story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: stretch; }
    .story-copy h2 { font-size: clamp(2.1rem, 3.4vw, 3rem); line-height: 1.1; margin: 12px 0 22px; color: var(--cream-ink); }
    .story-copy p { color: #D8CBC0; margin-bottom: 16px; max-width: 56ch; font-size: 0.96rem; letter-spacing: 0.01em; }
    .story-panel { background: var(--espresso-soft); border: 1px solid rgba(245, 239, 230, 0.14); padding: 32px; display: flex; flex-direction: column; justify-content: space-between; }
    .story-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; border-top: 1px solid rgba(245, 239, 230, 0.14); padding-top: 24px; margin-top: 24px; }
    .metric-val { font-family: "Cormorant Garamond", Georgia, serif; font-size: 1.85rem; font-weight: 600; color: var(--cream-ink); }
    .metric-label { font-size: 0.78rem; color: #C9BDB3; }

    /* Table */
    .table-wrap { overflow-x: auto; border-top: 1px solid var(--espresso); border-bottom: 1px solid var(--line); background: var(--surface); }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th { font-size: 0.78rem; font-weight: 600; color: var(--umber); padding: 16px 18px; border-bottom: 1px solid var(--line); }
    td { padding: 18px; border-bottom: 1px solid var(--line); font-size: 0.9rem; color: var(--bark); vertical-align: top; }
    td strong { color: var(--espresso); font-weight: 600; }
    th.num, td.num { text-align: right; white-space: nowrap; }
    .price-cell { font-weight: 600; color: var(--espresso); }
    .action-cell { text-align: right; white-space: nowrap; }

    /* Reviews */
    .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
    .review-card { background: var(--surface); border: 1px solid var(--line); padding: 28px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; }
    .review-quote { font-size: 0.94rem; color: var(--bark); line-height: 1.7; }
    .review-author { font-weight: 600; font-size: 0.92rem; color: var(--espresso); }
    .review-sub, .review-item { font-size: 0.78rem; color: var(--umber); margin-top: 2px; }

    /* Contact */
    .contact-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 48px; align-items: start; }
    .contact-details { display: flex; flex-direction: column; gap: 18px; margin-top: 24px; padding-top: 22px; border-top: 1px solid var(--line); font-size: 0.92rem; }
    .detail-label { font-size: 0.78rem; color: var(--umber); display: block; margin-bottom: 2px; }
    .composer { background: var(--surface); border: 1px solid var(--line); padding: 32px; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 18px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field.full { grid-column: 1 / -1; }
    label { font-size: 0.8rem; font-weight: 600; color: var(--espresso); }
    input, select, textarea { padding: 11px 13px; border: 1px solid var(--line); background: var(--canvas); color: var(--espresso); font-family: inherit; font-size: 0.9rem; }
    .preview-box { margin-top: 18px; padding: 14px 16px; background: var(--canvas); border: 1px solid var(--line); font-size: 0.84rem; color: var(--bark); }
    .composer-actions { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 12px; }

    /* Footer */
    footer { border-top: 1px solid var(--line); padding: 36px 0; font-size: 0.84rem; color: var(--umber); }
    .footer-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; }

    @media (max-width: 960px) {
      .hero-grid, .story-grid, .contact-grid { grid-template-columns: 1fr; }
      .product-grid, .reviews-grid { grid-template-columns: repeat(2, 1fr); }
      .standards { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 680px) {
      .nav-links, .desktop-cta { display: none; }
      .menu-toggle { display: inline-flex; }
      .product-grid, .reviews-grid, .form-grid { grid-template-columns: 1fr; }
      .hero-diptych { min-height: 280px; }
      table, thead, tbody, th, td, tr { display: block; }
      thead { display: none; }
      tr { border-bottom: 1px solid var(--line); padding: 14px 16px; }
      td { border: none; padding: 6px 0; text-align: left !important; white-space: normal !important; }
      td::before { content: attr(data-label); display: block; font-size: 0.72rem; color: var(--umber); margin-bottom: 2px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav-row">
      <a href="#top" class="brand">${escapeHtml(STUDIO_INFO.brand)}</a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="#collection">Collection</a>
        <a href="#story">Our Story</a>
        <a href="#bespoke">Bespoke</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#contact" class="btn btn-primary desktop-cta">Order on WhatsApp</a>
      <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false">Menu</button>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <a href="#collection" onclick="closeMobileMenu()">Collection</a>
      <a href="#story" onclick="closeMobileMenu()">Our Story</a>
      <a href="#bespoke" onclick="closeMobileMenu()">Bespoke</a>
      <a href="#contact" onclick="closeMobileMenu()">Contact</a>
      <a href="#contact" class="btn btn-primary" onclick="closeMobileMenu()">Order on WhatsApp</a>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="kicker">Toronto Leather Atelier &middot; Est. ${escapeHtml(STUDIO_INFO.established)}</p>
            <h1>${escapeHtml(STUDIO_INFO.slogan)}</h1>
            <p class="lead">
              Small-batch leather bags and Goodyear-welted footwear cut from full-grain vegetable-tanned hides and saddle-stitched by hand on Ossington Avenue in Toronto.
            </p>
            <div class="hero-actions">
              <a href="#collection" class="btn btn-primary">View Collection</a>
              <a href="#bespoke" class="text-btn">Explore Custom Services &rarr;</a>
            </div>
          </div>
          <div class="hero-diptych">
            <div class="hero-frame">
              <img src="${heroPrimaryImg}" alt="The Trinity Messenger Satchel in chestnut brown full-grain leather" />
            </div>
            <div class="hero-frame">
              <img src="${heroSecondaryImg}" alt="The Distillery Chelsea Boot in deep espresso full-grain leather" />
            </div>
          </div>
        </div>

        <div class="standards">
          <div>
            <p class="standard-title">100% Full-Grain</p>
            <p class="standard-sub">Italian &amp; Canadian bridle hides</p>
          </div>
          <div>
            <p class="standard-title">7 SPI Saddle Stitch</p>
            <p class="standard-sub">Waxed French linen thread</p>
          </div>
          <div>
            <p class="standard-title">Goodyear Welted</p>
            <p class="standard-sub">Resoleable for decades</p>
          </div>
          <div>
            <p class="standard-title">Lifetime Care</p>
            <p class="standard-sub">Free seam restitching in Toronto</p>
          </div>
        </div>
      </div>
    </section>

    <section class="band" id="collection">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Signature Catalogue &middot; Prices in CAD</p>
            <h2>The Collection</h2>
            <p class="section-sub">Six enduring silhouettes crafted in our Toronto workshop. Select a piece to order directly via WhatsApp.</p>
          </div>
          <div class="filter-bar" role="tablist" aria-label="Filter collection">
            <button type="button" class="filter-btn active" onclick="filterProducts('All', this)">All Pieces (6)</button>
            <button type="button" class="filter-btn" onclick="filterProducts('Bags', this)">Leather Bags (3)</button>
            <button type="button" class="filter-btn" onclick="filterProducts('Footwear', this)">Footwear (3)</button>
          </div>
        </div>
        <div class="product-grid" id="productGrid"></div>
      </div>
    </section>

    <section class="story-band" id="story">
      <div class="container story-grid">
        <div class="story-copy">
          <p class="kicker" style="color:#C9A88A;">Our Story &middot; Ossington Avenue, Toronto</p>
          <h2>Crafted Slowly So You Never Buy Twice</h2>
          <p>
            Ava Handmade Leather began in 2016 around a single wooden stitching pony in west-end Toronto. Frustrated by split-grain bags and cemented soles that lasted barely a single Canadian winter, our founders committed to traditional bench methods with zero shortcuts.
          </p>
          <p>
            Every hide is selected individually for tight fiber density, cut by hand knife, skived along stress seams, and saddle-stitched with two needles and waxed linen thread. Edges are sanded through four grits and hand-burnished with raw beeswax until smooth as glass.
          </p>
          <p>
            Because full-grain leather absorbs natural oils and sunlight rather than peeling, your satchel or boots grow more personal with every commute down Queen Street and every mile traveled.
          </p>
        </div>
        <div class="story-panel">
          <div>
            <p class="kicker" style="color:#C9A88A;">Bench Standard</p>
            <h3 style="font-size:1.7rem;color:#F5EFE6;margin-bottom:10px;">Two-Needle Lock Saddle Stitch</h3>
            <p style="font-size:0.9rem;color:#D8CBC0;">
              Each stitch forms an independent figure-eight lock through 3.2 mm bridle leather. Even if a thread wears through after twenty years of friction, adjacent stitches hold fast and can be renewed free of charge at our Toronto bench.
            </p>
          </div>
          <div class="story-metrics">
            <div>
              <p class="metric-val num">14–22h</p>
              <p class="metric-label">Bench hours per bag</p>
            </div>
            <div>
              <p class="metric-val num">3.2 mm</p>
              <p class="metric-label">Full-grain hide cut</p>
            </div>
            <div>
              <p class="metric-val">Lifetime</p>
              <p class="metric-label">Free restitching</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="band" id="bespoke">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Atelier Services &middot; Transparent CAD Pricing</p>
            <h2>Custom Orders &amp; Restoration</h2>
            <p class="section-sub">Tailored sizing, personal monogramming, bespoke dimensions, and lifelong sole rebuilding performed in-house in Toronto.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Included Craftsmanship</th>
                <th class="num">Turnaround</th>
                <th class="num">Starting Price</th>
                <th class="action-cell">Action</th>
              </tr>
            </thead>
            <tbody>${servicesRowsHtml}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="band" id="reviews" style="padding-top:16px;">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Client Stories &middot; Verified Toronto Patrons</p>
            <h2>Worn Through Toronto Winters</h2>
          </div>
        </div>
        <div class="reviews-grid">${testimonialsHtml}</div>
      </div>
    </section>

    <section class="band" id="contact" style="border-top:1px solid var(--line);">
      <div class="container contact-grid">
        <div>
          <p class="kicker">Visit or Message the Atelier</p>
          <h2 style="font-size:clamp(2rem,3vw,2.75rem);line-height:1.1;margin-bottom:14px;">Order Direct on WhatsApp</h2>
          <p style="color:var(--bark);font-size:0.95rem;">
            Speak directly with our leatherworkers about sizing, hide swatches, local Toronto studio pickup, or international shipping.
          </p>
          <div style="margin-top:24px;">
            <a id="directWaBtn" href="https://wa.me/${STUDIO_INFO.whatsappDigits}?text=Hello%20Ava%20Handmade%20Leather%20Toronto%2C%20I%20would%20like%20to%20inquire%20about%20ordering%20a%20handcrafted%20piece." target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Chat &amp; Order on WhatsApp
            </a>
          </div>
          <div class="contact-details">
            <div><span class="detail-label">Toronto Studio</span>${escapeHtml(STUDIO_INFO.address)}</div>
            <div><span class="detail-label">Bench Hours</span>${escapeHtml(STUDIO_INFO.hours)}</div>
            <div><span class="detail-label">WhatsApp &amp; Phone</span><span class="num">${escapeHtml(STUDIO_INFO.phoneDisplay)}</span></div>
            <div><span class="detail-label">Email</span>${escapeHtml(STUDIO_INFO.email)}</div>
          </div>
        </div>

        <div class="composer">
          <h3 style="font-size:1.75rem;margin-bottom:4px;">Compose Your WhatsApp Order</h3>
          <p style="font-size:0.86rem;color:var(--umber);">Pre-fill your item, leather shade, and monogram details before opening WhatsApp.</p>
          <div class="form-grid">
            <div class="field full">
              <label for="orderItem">Piece or Custom Service</label>
              <select id="orderItem" onchange="updateOrderPreview()">${selectOptionsHtml}</select>
            </div>
            <div class="field">
              <label for="orderFinish">Leather Finish</label>
              <select id="orderFinish" onchange="updateOrderPreview()">${finishOptionsHtml}</select>
            </div>
            <div class="field">
              <label for="orderMonogram">Optional Monogram (up to 3 letters)</label>
              <input id="orderMonogram" type="text" maxlength="3" placeholder="e.g. AHL" oninput="updateOrderPreview()" />
            </div>
            <div class="field full">
              <label for="orderNotes">Shoe Size, Strap Length, or Notes</label>
              <textarea id="orderNotes" rows="3" placeholder="e.g. Size US 10 D, Toronto studio pickup next Saturday" oninput="updateOrderPreview()"></textarea>
            </div>
          </div>
          <div class="preview-box" id="orderPreview"></div>
          <div class="composer-actions">
            <a id="composerWaLink" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Send Order on WhatsApp</a>
            <button type="button" class="btn btn-outline" id="copyBtn" onclick="copyOrderText()">Copy Summary</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-row">
      <p>&copy; 2026 ${escapeHtml(STUDIO_INFO.brand)} &middot; Handcrafted in ${escapeHtml(STUDIO_INFO.city)}</p>
      <div style="display:flex;gap:20px;flex-wrap:wrap;">
        <a href="#collection">Collection</a>
        <a href="#story">Our Story</a>
        <a href="#bespoke">Bespoke</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  </footer>

  <script>
    const PRODUCTS = ${productsJson};
    const WA_NUMBER = "${STUDIO_INFO.whatsappDigits}";

    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    function closeMobileMenu() {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    function renderProducts(category) {
      const grid = document.getElementById('productGrid');
      const items = category === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
      grid.innerHTML = items.map(p => \`
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="\${p.image}" alt="\${p.alt}" />
          </div>
          <div class="product-body">
            <p class="product-meta">\${p.category === 'Bags' ? 'Leather Bags' : 'Footwear'} &middot; \${p.finish}</p>
            <div class="product-title-row">
              <h3>\${p.name}</h3>
              <span class="product-price num">$\${p.price} CAD</span>
            </div>
            <p class="product-spec">\${p.shortSpec}</p>
            <div class="product-actions">
              <span style="font-size:0.78rem;color:#7C685B;">\${p.availability}</span>
              <button type="button" class="text-btn" onclick="selectInquiryItem('\${p.name} ($\${p.price} CAD)', '\${p.finish}')">Order on WhatsApp &rarr;</button>
            </div>
          </div>
        </article>
      \`).join('');
    }

    function filterProducts(category, btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(category);
    }

    function selectInquiryItem(itemLabel, finish) {
      const select = document.getElementById('orderItem');
      for (const opt of select.options) {
        if (opt.value.includes(itemLabel) || opt.text.includes(itemLabel)) {
          select.value = opt.value;
          break;
        }
      }
      if (finish) {
        const finishSelect = document.getElementById('orderFinish');
        for (const opt of finishSelect.options) {
          if (opt.value.toLowerCase() === finish.toLowerCase()) {
            finishSelect.value = opt.value;
            break;
          }
        }
      }
      updateOrderPreview();
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }

    function getOrderMessage() {
      const item = document.getElementById('orderItem').value;
      const finish = document.getElementById('orderFinish').value;
      const monogram = document.getElementById('orderMonogram').value.trim().toUpperCase();
      const notes = document.getElementById('orderNotes').value.trim();
      const parts = [
        'Hello Ava Handmade Leather Toronto, I would like to place an order / inquiry:',
        'Item: ' + item,
        'Preferred Leather Finish: ' + finish,
      ];
      if (monogram) parts.push('Monogram Initials (+$25 CAD): ' + monogram);
      if (notes) parts.push('Details: ' + notes);
      return parts.join(' | ');
    }

    function updateOrderPreview() {
      const msg = getOrderMessage();
      document.getElementById('orderPreview').textContent = msg;
      document.getElementById('composerWaLink').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    }

    function copyOrderText() {
      const btn = document.getElementById('copyBtn');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(getOrderMessage()).then(() => {
          btn.textContent = 'Copied to Clipboard';
          setTimeout(() => { btn.textContent = 'Copy Summary'; }, 2200);
        });
      }
    }

    renderProducts('All');
    updateOrderPreview();
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'ava-handmade-leather.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
