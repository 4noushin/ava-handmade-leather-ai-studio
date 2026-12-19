import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CUSTOM_SERVICES,
  LEATHER_FINISHES,
  PRODUCTS,
  Product,
  ProductCategory,
  STUDIO_INFO,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from './data/catalog';
import { LeatherImage } from './components/LeatherImage';
import { CraftAnatomyDiagram } from './components/CraftAnatomyDiagram';
import { ProductModal } from './components/ProductModal';
import { downloadStandaloneSingleFileHtml } from './utils/exportSingleHtml';

type FilterTab = 'All' | ProductCategory;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // WhatsApp Order Composer State
  const [orderItem, setOrderItem] = useState<string>(
    `${PRODUCTS[0].name} ($${PRODUCTS[0].price} CAD)`
  );
  const [orderFinish, setOrderFinish] = useState<string>(LEATHER_FINISHES[0].name);
  const [monogram, setMonogram] = useState<string>('');
  const [orderNotes, setOrderNotes] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [exportingHtml, setExportingHtml] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const orderOptions = useMemo(
    () => [
      ...PRODUCTS.map((p) => `${p.name} ($${p.price} CAD)`),
      ...CUSTOM_SERVICES.map((s) => `Custom Service: ${s.service} (${s.price})`),
    ],
    []
  );

  const composedWhatsAppMessage = useMemo(() => {
    const cleanMono = monogram.trim().toUpperCase();
    const cleanNotes = orderNotes.trim();
    const segments = [
      'Hello Ava Handmade Leather Toronto, I would like to place an order / studio inquiry:',
      `Item: ${orderItem}`,
      `Leather Finish: ${orderFinish}`,
    ];
    if (cleanMono) {
      segments.push(`Monogram Initials (+$25 CAD): ${cleanMono}`);
    }
    if (cleanNotes) {
      segments.push(`Notes / Sizing: ${cleanNotes}`);
    }
    return segments.join(' | ');
  }, [orderItem, orderFinish, monogram, orderNotes]);

  const directWhatsAppHref = buildWhatsAppUrl(
    'Hello Ava Handmade Leather Toronto, I would like to inquire about ordering a handcrafted leather piece.'
  );

  const handleSelectForComposer = (itemName: string, finish?: string, note?: string) => {
    const matchedOption =
      orderOptions.find((opt) => opt.toLowerCase().includes(itemName.toLowerCase())) || itemName;
    setOrderItem(matchedOption);
    if (finish) {
      const matchedFinish = LEATHER_FINISHES.find(
        (f) => f.name.toLowerCase() === finish.toLowerCase()
      );
      if (matchedFinish) setOrderFinish(matchedFinish.name);
    }
    if (note) {
      setOrderNotes(note);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(composedWhatsAppMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleDownloadSingleFile = async () => {
    setExportingHtml(true);
    try {
      await downloadStandaloneSingleFileHtml();
    } finally {
      setExportingHtml(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F4EE] text-[#231812] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E3D9CC] bg-[#F8F4EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-[#231812] whitespace-nowrap shrink-0"
          >
            {STUDIO_INFO.brand}
          </a>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A463A]"
          >
            <a
              href="#collection"
              className="border-b border-transparent py-1 hover:border-[#7A3E1D] hover:text-[#231812] transition-colors whitespace-nowrap shrink-0"
            >
              Collection
            </a>
            <a
              href="#story"
              className="border-b border-transparent py-1 hover:border-[#7A3E1D] hover:text-[#231812] transition-colors whitespace-nowrap shrink-0"
            >
              Our Story
            </a>
            <a
              href="#bespoke"
              className="border-b border-transparent py-1 hover:border-[#7A3E1D] hover:text-[#231812] transition-colors whitespace-nowrap shrink-0"
            >
              Bespoke
            </a>
            <a
              href="#contact"
              className="border-b border-transparent py-1 hover:border-[#7A3E1D] hover:text-[#231812] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-[#7A3E1D] hover:bg-[#5E2E14] text-[#FCF9F5] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-[#E3D9CC] bg-[#FCF9F5] text-[#231812] hover:bg-[#EFE7DC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E3D9CC] bg-[#FCF9F5] px-4 py-5 space-y-3"
          >
            {[
              { label: 'Collection', href: '#collection' },
              { label: 'Our Story', href: '#story' },
              { label: 'Bespoke Services', href: '#bespoke' },
              { label: 'Client Reviews', href: '#reviews' },
              { label: 'Contact & WhatsApp', href: '#contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-[#231812] border-b border-[#EFE7DC]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-[#7A3E1D] text-[#FCF9F5] px-5 py-3 text-sm font-medium"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#7C685B]">
                  <span>Toronto Leather Atelier</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Est. {STUDIO_INFO.established}</span>
                  <span aria-hidden="true">·</span>
                  <span>Ossington Ave</span>
                </div>

                <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold leading-[1.04] tracking-tight text-[#231812] text-balance">
                  {STUDIO_INFO.slogan}
                </h1>

                <p className="mt-5 text-base leading-relaxed text-[#5A463A] max-w-[46ch]">
                  Small-batch leather bags and Goodyear-welted footwear cut from full-grain
                  vegetable-tanned hides and saddle-stitched by hand in our Toronto studio. Made to
                  deepen in patina through decades of Canadian seasons.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2.5 bg-[#7A3E1D] hover:bg-[#5E2E14] text-[#FCF9F5] px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    View Collection
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#bespoke"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231812] border-b border-[#231812]/35 pb-0.5 hover:border-[#7A3E1D] hover:text-[#7A3E1D] transition-colors whitespace-nowrap shrink-0"
                  >
                    Custom Services &amp; Pricing
                  </a>
                </div>
              </div>

              {/* Right Editorial Diptych (Bags + Footwear) */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="grid grid-cols-12 gap-4 flex-1 min-h-[340px] sm:min-h-[440px] lg:min-h-[500px]">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(PRODUCTS[1])}
                    className="group col-span-7 relative overflow-hidden border border-[#E3D9CC] bg-[#EFE7DC] text-left cursor-pointer"
                    aria-label="Inspect The Trinity Messenger Satchel"
                  >
                    <LeatherImage
                      src={PRODUCTS[1].image}
                      alt={PRODUCTS[1].alt}
                      title={PRODUCTS[1].name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(PRODUCTS[4])}
                    className="group col-span-5 relative overflow-hidden border border-[#E3D9CC] bg-[#EFE7DC] text-left cursor-pointer"
                    aria-label="Inspect The Distillery Chelsea Boot"
                  >
                    <LeatherImage
                      src={PRODUCTS[4].image}
                      alt={PRODUCTS[4].alt}
                      title={PRODUCTS[4].name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C685B]">
                  <span>Featured: The Trinity Satchel &amp; The Distillery Chelsea Boot</span>
                  <span>Click any piece to inspect hide &amp; sizing</span>
                </div>
              </div>
            </div>

            {/* Full-Width Atelier Standards Strip Below Hero Split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#E3D9CC] py-6">
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#231812]">
                  100% Full-Grain
                </p>
                <p className="mt-0.5 text-xs text-[#7C685B]">
                  Vegetable-tanned Italian &amp; Canadian hides
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#231812] tabular-nums">
                  7 SPI Saddle Stitch
                </p>
                <p className="mt-0.5 text-xs text-[#7C685B]">
                  Two-needle waxed French linen seams
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#231812]">
                  Goodyear Welted
                </p>
                <p className="mt-0.5 text-xs text-[#7C685B]">
                  Cork footbed, resoleable for decades
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#231812]">
                  Lifetime Seam Care
                </p>
                <p className="mt-0.5 text-xs text-[#7C685B]">
                  Complimentary restitching in Toronto
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6-Product Collection Section */}
        <section id="collection" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs text-[#7C685B]">
                  Signature Catalogue · All Prices in Canadian Dollars (CAD)
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#231812] text-balance">
                  The Collection
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#5A463A] max-w-xl">
                  Six enduring silhouettes — three structured leather bags and three hand-welted
                  footwear styles — cut, stitched, and burnished individually at our Toronto bench.
                </p>
              </div>

              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter collection by category"
                className="inline-flex items-center gap-1 border border-[#E3D9CC] bg-[#EFE7DC] p-1 self-start md:self-auto"
              >
                {(
                  [
                    { id: 'All', label: 'All Pieces (6)' },
                    { id: 'Bags', label: 'Leather Bags (3)' },
                    { id: 'Footwear', label: 'Footwear (3)' },
                  ] as const
                ).map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#FCF9F5] text-[#231812] shadow-xs'
                          : 'text-[#5A463A] hover:text-[#231812]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uniform 3-Column Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group bg-[#FCF9F5] border border-[#E3D9CC] flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#231812]/8"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#EFE7DC] text-left cursor-pointer"
                    aria-label={`Inspect ${product.name}`}
                  >
                    <LeatherImage
                      src={product.image}
                      alt={product.alt}
                      title={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center gap-2 text-xs text-[#7C685B]">
                      <span>{product.category === 'Bags' ? 'Leather Bags' : 'Footwear'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.finish}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.availability}</span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold leading-snug text-[#231812]">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="text-left hover:text-[#7A3E1D] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <span className="text-base font-semibold text-[#231812] tabular-nums whitespace-nowrap shrink-0">
                        ${product.price}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[#5A463A] leading-relaxed flex-1">
                      {product.shortSpec}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#ECE3D7] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-xs font-medium text-[#5A463A] hover:text-[#231812] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectForComposer(product.name, product.finish)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A3E1D] hover:text-[#5E2E14] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Order via WhatsApp
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story Section (Deep Espresso Editorial Band) */}
        <section id="story" className="bg-[#231812] text-[#F5EFE6] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-14">
              {/* Left Craftsmanship Narrative */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#C9A88A]">
                  <span>Our Story</span>
                  <span aria-hidden="true">·</span>
                  <span>Hand-Stitched in Toronto Since 2016</span>
                </div>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-[1.08] text-[#F5EFE6] text-balance">
                  Built Slowly at the Bench So You Never Buy Twice.
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-[1.7] tracking-[0.01em] text-[#D8CBC0] max-w-[58ch]">
                  <p>
                    Ava Handmade Leather opened in 2016 around a single hardwood stitching pony on
                    Ossington Avenue. After years of seeing mass-produced leather goods crack,
                    delaminate, and surrender to Toronto slush after a single winter, we returned to
                    nineteenth-century harness and shoemaking methods.
                  </p>
                  <p>
                    We work exclusively with full-grain vegetable-tanned hides—the dense outer layer
                    of the skin that retains its natural grain strength. Every panel is cut by hand
                    knife, edges are sanded across four progressive grits and sealed with raw
                    Ontario beeswax, and every structural seam is saddle-stitched with two needles
                    by hand.
                  </p>
                  <p>
                    Our footwear is lasted over cork-filled leather insoles and 360-degree Goodyear
                    storm welts, allowing your boots and derbies to be resoled repeatedly over
                    decades while keeping the upper leather already molded to your stride.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F5EFE6]/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-[#C9A88A]">
                  <span>No synthetic linings</span>
                  <span aria-hidden="true">·</span>
                  <span>Solid cast brass fittings</span>
                  <span aria-hidden="true">·</span>
                  <span>Signed &amp; numbered inside every piece</span>
                </div>
              </div>

              {/* Right Inline SVG Craft Anatomy & Patina Diagram */}
              <div className="lg:col-span-6">
                <CraftAnatomyDiagram />
              </div>
            </div>
          </div>
        </section>

        {/* Bespoke & Custom Services Pricing Table */}
        <section id="bespoke" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs text-[#7C685B]">
                Bespoke Commissions &amp; Restoration · Toronto Workshop Rates (CAD)
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#231812] text-balance">
                Custom Services &amp; Pricing
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5A463A]">
                Whether you need split-size footwear fitting, custom interior laptop dividers, or
                winter salt restoration, all work is completed in-house at our Ossington Avenue
                bench.
              </p>
            </div>

            {/* Responsive Hairline Pricing Table */}
            <div className="border-t border-[#231812] border-b border-b-[#E3D9CC] bg-[#FCF9F5]">
              {/* Desktop / Tablet Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E3D9CC] text-xs font-semibold text-[#7C685B]">
                      <th scope="col" className="py-4 pl-6 pr-4">
                        Service
                      </th>
                      <th scope="col" className="py-4 px-4">
                        Included Craftsmanship
                      </th>
                      <th scope="col" className="py-4 px-4 text-right whitespace-nowrap">
                        Turnaround
                      </th>
                      <th scope="col" className="py-4 px-4 text-right whitespace-nowrap">
                        Price (CAD)
                      </th>
                      <th scope="col" className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                        Inquiry
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE3D7] text-sm">
                    {CUSTOM_SERVICES.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-[#F8F4EE]/70 transition-colors"
                      >
                        <td className="py-5 pl-6 pr-4 font-semibold text-[#231812] align-top">
                          {item.service}
                        </td>
                        <td className="py-5 px-4 text-[#5A463A] leading-relaxed max-w-md align-top">
                          {item.details}
                        </td>
                        <td className="py-5 px-4 text-right text-[#5A463A] tabular-nums whitespace-nowrap align-top">
                          {item.turnaround}
                        </td>
                        <td className="py-5 px-4 text-right font-semibold text-[#231812] tabular-nums whitespace-nowrap align-top">
                          {item.price}
                        </td>
                        <td className="py-5 pl-4 pr-6 text-right whitespace-nowrap align-top">
                          <button
                            type="button"
                            onClick={() => handleSelectForComposer(item.service)}
                            className="text-xs font-semibold text-[#7A3E1D] hover:text-[#5E2E14] border-b border-transparent hover:border-[#7A3E1D] pb-0.5 transition-colors cursor-pointer"
                          >
                            Request
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Pricing Rows (Zero Horizontal Overflow) */}
              <div className="md:hidden divide-y divide-[#E3D9CC]">
                {CUSTOM_SERVICES.map((item) => (
                  <div key={item.id} className="p-5 space-y-2.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-sans text-base font-semibold text-[#231812]">
                        {item.service}
                      </h3>
                      <span className="text-sm font-semibold text-[#231812] tabular-nums whitespace-nowrap shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#5A463A] leading-relaxed">{item.details}</p>
                    <div className="pt-1 flex items-center justify-between text-xs">
                      <span className="text-[#7C685B] tabular-nums">
                        Turnaround: {item.turnaround}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectForComposer(item.service)}
                        className="font-semibold text-[#7A3E1D] py-1.5 px-2 -mr-2 cursor-pointer"
                      >
                        Request Service →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3 Customer Testimonials (Adjacent to Bespoke & Craft Claims) */}
        <section id="reviews" className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs text-[#7C685B]">
                Verified Toronto Patrons · Long-Term Wear Reports
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#231812] text-balance">
                Notes From Our Clients
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((review) => (
                <figure
                  key={review.id}
                  className="bg-[#FCF9F5] border border-[#E3D9CC] p-7 flex flex-col justify-between gap-6"
                >
                  <blockquote className="text-sm leading-[1.75] text-[#4A382E]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>

                  <figcaption className="pt-5 border-t border-[#ECE3D7]">
                    <p className="text-sm font-semibold text-[#231812]">{review.author}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#7C685B]">
                      <span>{review.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.neighborhood}</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#7A3E1D]">
                      <span>{review.itemOwned}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{review.yearsOwned}</span>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & WhatsApp Ordering Section */}
        <section id="contact" className="border-t border-[#E3D9CC] bg-[#F3ECE2] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Toronto Studio Info + Direct WhatsApp CTA */}
              <div className="lg:col-span-5">
                <p className="text-xs text-[#7C685B]">
                  Toronto Studio &amp; Direct Ordering
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#231812] text-balance">
                  Order Directly on WhatsApp
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A463A]">
                  Message our leatherworkers directly to confirm hide availability, arrange a foot
                  tracing appointment on Ossington Avenue, or place an order for Canada-wide and
                  international courier delivery.
                </p>

                <div className="mt-7">
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#7A3E1D] hover:bg-[#5E2E14] text-[#FCF9F5] px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Order on WhatsApp
                  </a>
                </div>

                <dl className="mt-10 pt-8 border-t border-[#DFD5C7] space-y-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#7C685B]">Workshop &amp; Fitting Room</dt>
                    <dd className="mt-1 font-medium text-[#231812]">{STUDIO_INFO.address}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7C685B]">Studio Hours</dt>
                    <dd className="mt-1 font-medium text-[#231812]">{STUDIO_INFO.hours}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs text-[#7C685B]">WhatsApp &amp; Phone</dt>
                      <dd className="mt-1 font-medium text-[#231812] tabular-nums">
                        {STUDIO_INFO.phoneDisplay}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7C685B]">Atelier Email</dt>
                      <dd className="mt-1 font-medium text-[#231812]">{STUDIO_INFO.email}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Right Interactive WhatsApp Order Composer */}
              <div className="lg:col-span-7 bg-[#FCF9F5] border border-[#E3D9CC] p-6 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#231812]">
                  Prepare Your WhatsApp Order
                </h3>
                <p className="mt-1.5 text-sm text-[#7C685B]">
                  Choose your piece or bespoke service below to pre-fill a clean WhatsApp message
                  for our bench team.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="composer-item"
                      className="block text-xs font-semibold text-[#231812] mb-2"
                    >
                      Piece or Custom Service
                    </label>
                    <select
                      id="composer-item"
                      value={orderItem}
                      onChange={(e) => setOrderItem(e.target.value)}
                      className="w-full border border-[#DFD5C7] bg-[#F8F4EE] px-3.5 py-2.5 text-sm text-[#231812]"
                    >
                      {orderOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="composer-finish"
                      className="block text-xs font-semibold text-[#231812] mb-2"
                    >
                      Preferred Leather Finish
                    </label>
                    <select
                      id="composer-finish"
                      value={orderFinish}
                      onChange={(e) => setOrderFinish(e.target.value)}
                      className="w-full border border-[#DFD5C7] bg-[#F8F4EE] px-3.5 py-2.5 text-sm text-[#231812]"
                    >
                      {LEATHER_FINISHES.map((finish) => (
                        <option key={finish.name} value={finish.name}>
                          {finish.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="composer-monogram"
                      className="block text-xs font-semibold text-[#231812] mb-2"
                    >
                      Optional Monogram (up to 3 letters, +$25)
                    </label>
                    <input
                      id="composer-monogram"
                      type="text"
                      maxLength={3}
                      value={monogram}
                      onChange={(e) => setMonogram(e.target.value.replace(/[^a-zA-Z]/g, ''))}
                      placeholder="e.g. AHL"
                      className="w-full border border-[#DFD5C7] bg-[#F8F4EE] px-3.5 py-2.5 text-sm uppercase tracking-widest text-[#231812] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#9A877A]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="composer-notes"
                      className="block text-xs font-semibold text-[#231812] mb-2"
                    >
                      Footwear Size, Custom Strap Drop, or Pickup Notes
                    </label>
                    <textarea
                      id="composer-notes"
                      rows={3}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="e.g. US 10 D width, prefer studio fitting on Saturday afternoon"
                      className="w-full border border-[#DFD5C7] bg-[#F8F4EE] px-3.5 py-2.5 text-sm text-[#231812] placeholder:text-[#9A877A]"
                    />
                  </div>
                </div>

                {/* Live Formatted Message Preview */}
                <div className="mt-5 border border-[#E6DDD1] bg-[#F8F4EE] p-4">
                  <p className="text-xs font-medium text-[#7C685B] mb-1.5">
                    WhatsApp Message Preview
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#4A382E]">
                    {composedWhatsAppMessage}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(composedWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#7A3E1D] hover:bg-[#5E2E14] text-[#FCF9F5] px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send Order on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 border border-[#231812]/25 hover:border-[#231812] text-[#231812] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-4 w-4 text-[#7A3E1D]" aria-hidden="true" />
                        Summary Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E3D9CC] bg-[#F8F4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-[#231812]">
              {STUDIO_INFO.brand}
            </p>
            <p className="mt-1 text-xs text-[#7C685B]">
              &copy; 2026 {STUDIO_INFO.brand} · Handcrafted on Ossington Avenue, Toronto
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5A463A]">
            <a href="#collection" className="hover:text-[#231812] transition-colors">
              Collection
            </a>
            <a href="#story" className="hover:text-[#231812] transition-colors">
              Our Story
            </a>
            <a href="#bespoke" className="hover:text-[#231812] transition-colors">
              Bespoke
            </a>
            <a href="#contact" className="hover:text-[#231812] transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={handleDownloadSingleFile}
              disabled={exportingHtml}
              className="inline-flex items-center gap-1.5 font-medium text-[#7A3E1D] hover:text-[#5E2E14] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {exportingHtml ? 'Preparing HTML...' : 'Download Single-File HTML'}
            </button>
          </div>
        </div>
      </footer>

      {/* Product Inspection Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectForComposer={handleSelectForComposer}
      />
    </div>
  );
}
