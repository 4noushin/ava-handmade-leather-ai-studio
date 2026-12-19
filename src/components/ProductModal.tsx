import { useEffect, useState } from 'react';
import { X, MessageCircle, ArrowRight } from 'lucide-react';
import { Product, buildWhatsAppUrl } from '../data/catalog';
import { LeatherImage } from './LeatherImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectForComposer: (productName: string, finish: string, note: string) => void;
}

const SHOE_SIZES = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'];

export function ProductModal({ product, onClose, onSelectForComposer }: ProductModalProps) {
  const [selectedFinish, setSelectedFinish] = useState('');
  const [selectedSize, setSelectedSize] = useState('US 9');
  const [addMonogram, setAddMonogram] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFinish(product.availableFinishes[0]?.name || product.finish);
      setSelectedSize('US 9');
      setAddMonogram(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const totalPrice = product.price + (addMonogram ? 25 : 0);
  const specDetail =
    product.category === 'Footwear'
      ? `Size: ${selectedSize}${addMonogram ? ' + Insole Monogram (+$25)' : ''}`
      : addMonogram
        ? 'With 3-Letter Blind Monogram (+$25)'
        : 'Standard Atelier Finish';

  const whatsappMessage = `Hello Ava Handmade Leather Toronto, I would like to order ${product.name} in ${selectedFinish} (${specDetail}, CAD $${totalPrice}). Please let me know current availability and studio pickup or shipping details.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231812]/65 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FCF9F5] border border-[#DFD5C7] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center bg-[#FCF9F5]/90 text-[#231812] border border-[#E3D9CC] hover:bg-[#EFE7DC] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Studio Gallery */}
          <div className="md:col-span-6 bg-[#EFE7DC] flex flex-col">
            <div className="aspect-[4/3] md:aspect-auto md:flex-1 overflow-hidden">
              <LeatherImage
                src={product.image}
                alt={product.alt}
                title={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 py-4 border-t border-[#E3D9CC] bg-[#F8F4EE] text-xs text-[#7C685B] flex items-center justify-between gap-4">
              <span>{product.availability}</span>
              <span>{product.leadTime}</span>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#7C685B]">
                <span>{product.category === 'Bags' ? 'Leather Bags' : 'Hand-Welted Footwear'}</span>
                <span aria-hidden="true">·</span>
                <span>Toronto Studio</span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h2
                  id="modal-product-title"
                  className="font-display text-3xl font-semibold text-[#231812] leading-tight"
                >
                  {product.name}
                </h2>
                <span className="text-xl font-semibold text-[#231812] tabular-nums whitespace-nowrap shrink-0">
                  ${totalPrice} <span className="text-xs font-normal text-[#7C685B]">CAD</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5A463A]">{product.description}</p>

              {/* Specs List */}
              <dl className="mt-5 space-y-2.5 border-y border-[#E6DDD1] py-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#7C685B] shrink-0">Hide</dt>
                  <dd className="text-right font-medium text-[#231812]">{product.hideSpec}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#7C685B] shrink-0">Construction</dt>
                  <dd className="text-right font-medium text-[#231812]">{product.construction}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#7C685B] shrink-0">Dimensions / Fit</dt>
                  <dd className="text-right font-medium text-[#231812]">
                    {product.dimensionsOrSizing}
                  </dd>
                </div>
              </dl>

              {/* Interactive Leather Finish Selector */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#231812]">
                  Leather Finish: <span className="font-normal text-[#7C685B]">{selectedFinish}</span>
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {product.availableFinishes.map((item) => {
                    const active = selectedFinish === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedFinish(item.name)}
                        className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#7A3E1D] bg-[#F5EDE3] text-[#231812]'
                            : 'border-[#E3D9CC] bg-[#FCF9F5] text-[#5A463A] hover:border-[#B9A896]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: item.swatch }}
                          aria-hidden="true"
                        />
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footwear Size Selector */}
              {product.category === 'Footwear' && (
                <div className="mt-4">
                  <p className="text-xs font-medium text-[#231812]">Select Size</p>
                  <div className="mt-2 grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {SHOE_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 text-xs font-medium tabular-nums border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[#7A3E1D] bg-[#231812] text-[#FCF9F5]'
                              : 'border-[#E3D9CC] bg-[#FCF9F5] text-[#5A463A] hover:border-[#B9A896]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Monogram Toggle */}
              <label className="mt-4 flex items-center justify-between gap-3 border border-[#E6DDD1] bg-[#F8F4EE] px-4 py-3 cursor-pointer">
                <span className="text-xs text-[#231812]">
                  Add Hand-Pressed 3-Letter Monogram
                </span>
                <span className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-medium text-[#7C685B] tabular-nums">+$25 CAD</span>
                  <input
                    type="checkbox"
                    checked={addMonogram}
                    onChange={(e) => setAddMonogram(e.target.checked)}
                    className="h-4 w-4 accent-[#7A3E1D]"
                  />
                </span>
              </label>
            </div>

            {/* Purchase CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#7A3E1D] hover:bg-[#5E2E14] text-[#FCF9F5] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  onSelectForComposer(product.name, selectedFinish, specDetail);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 border border-[#231812]/25 hover:border-[#231812] text-[#231812] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Customize Note
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
