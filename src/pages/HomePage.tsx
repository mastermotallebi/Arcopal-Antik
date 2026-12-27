import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Sparkles, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import floralSetImg from '../assets/images/product_arcopal_floral_set_1798355890754.jpg';

type PriceRangeId = 'all' | 'under-2m' | '2m-to-6m' | 'above-6m';

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'همه قیمت‌ها' },
  { id: 'under-2m', label: 'زیر ۲ میلیون' },
  { id: '2m-to-6m', label: '۲ تا ۶ میلیون' },
  { id: 'above-6m', label: 'بالای ۶ میلیون' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();

  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');

  const availableBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brandName))),
    []
  );

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of PRODUCTS) {
      for (const v of p.variants) {
        if (!map.has(v.colorHex)) {
          map.set(v.colorHex, v.colorName);
        }
      }
    }
    return Array.from(map.entries()).map(([hex, name]) => ({ hex, name }));
  }, []);

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.categoryId !== activeCategory) return false;
      if (selectedBrand !== 'all' && p.brandName !== selectedBrand) return false;
      if (selectedColor !== 'all' && !p.variants.some((v) => v.colorHex === selectedColor)) {
        return false;
      }
      const minPrice = Math.min(...p.variants.map((v) => v.price));
      if (priceRange === 'under-2m' && minPrice >= 2000000) return false;
      if (priceRange === '2m-to-6m' && (minPrice < 2000000 || minPrice > 6000000)) return false;
      if (priceRange === 'above-6m' && minPrice <= 6000000) return false;
      return true;
    });
  }, [activeCategory, selectedBrand, selectedColor, priceRange]);

  const servingAndBridal = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categoryId === 'serving' ||
          p.categoryId === 'bridal' ||
          p.categoryId === 'floral'
      ),
    []
  );

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedBrand !== 'all' ||
    selectedColor !== 'all' ||
    priceRange !== 'all';

  const resetFilters = () => {
    setActiveCategory('all');
    setSelectedBrand('all');
    setSelectedColor('all');
    setPriceRange('all');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Dark Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-white pt-10 pb-10 sm:pb-12"
      >
        {/* Top Light-to-Dark Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-rose-300 hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-rose-100/75 mt-1">
              منتخب سرویس‌های آرکوپال، اوپال مشکی و ظروف پذیرایی (قیمت و موجودی نمونه)
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                resetFilters();
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-white text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-rose-200">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/90 group-hover:text-white">
                  <span>مشاهده ظروف</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#f4f3f5] overflow-hidden shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform border border-white/25">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Category + Brand + Color + Price Filters */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`محصولات ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} کالا`}
            actionLabel="نمایش همه"
            onAction={resetFilters}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Color, Brand & Price Secondary Filter Strip */}
          <div className="mb-5 p-3 sm:p-4 rounded-2xl bg-[var(--brand-surface)] border border-[var(--brand-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-text)]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                <span>فیلتر سریع:</span>
              </span>

              {/* Brand Selector */}
              <select
                aria-label="فیلتر بر اساس برند"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="h-9 px-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-background)] text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer"
              >
                <option value="all">همه برندها</option>
                {availableBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              {/* Price Range Selector */}
              <select
                aria-label="فیلتر بر اساس بازه قیمت"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeId)}
                className="h-9 px-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-background)] text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer"
              >
                {PRICE_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>

              {/* Color Swatches */}
              <div className="flex items-center gap-1.5" role="group" aria-label="فیلتر بر اساس رنگ">
                <span className="text-[11px] text-[var(--brand-muted)] ml-1">رنگ:</span>
                <button
                  type="button"
                  onClick={() => setSelectedColor('all')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                    selectedColor === 'all'
                      ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                      : 'border-[var(--brand-border)] text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                  }`}
                >
                  همه
                </button>
                {availableColors.map((col) => {
                  const active = selectedColor === col.hex;
                  return (
                    <button
                      key={col.hex}
                      type="button"
                      title={col.name}
                      aria-label={`رنگ ${col.name}`}
                      aria-pressed={active}
                      onClick={() => setSelectedColor(active ? 'all' : col.hex)}
                      className={`w-6 h-6 rounded-full border border-black/20 cursor-pointer transition-transform ${
                        active
                          ? 'ring-2 ring-[var(--brand-primary)] ring-offset-1 scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>پاک کردن فیلترها</span>
              </button>
            )}
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="rounded-3xl bg-[var(--brand-surface)] border border-dashed border-[var(--brand-border)] p-10 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                محصولی با این ترکیب فیلتر پیدا نشد
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-1">
                برای مشاهده همه ظروف آرکوپال و سرویس‌های غذاخوری، فیلترها را بازنشانی کنید.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <HorizontalProductCarousel
              products={filteredCatalog}
              promoBanner={
                <button
                  type="button"
                  onClick={() => navigate('/product/arcopal-burgundy-26')}
                  className="w-full rounded-[22px] bg-gradient-to-b from-[#4a1426] via-[#6f1f38] to-[#261218] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                      <Sparkles className="w-6 h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      کالکشن منتخب {BRAND.persianName}
                    </h3>
                    <p className="text-[11px] text-rose-100 leading-relaxed">
                      درج دقیق تعداد پارچه، طرح و جزئیات لعاب
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[var(--brand-text)] text-xs font-bold">
                    <span>سرویس ۲۶ پارچه</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              }
            />
          )}
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#28151b] via-[#4a1929] to-[#6f1f38] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-semibold text-rose-200">
                ویژه چیدمان جهیزیه · {BRAND.persianName}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                سرویس‌های گل‌دار و کلاسیک رز آنتیک
              </h2>
              <p className="text-xs sm:text-sm text-rose-50/90 mt-1.5 leading-relaxed">
                انتخابی ظریف، ماندگار و هماهنگ برای میز ناهارخوری و پذیرایی مهمان‌ها با امکان سفارش ست‌های ۲۶ و ۳۸ پارچه
              </p>
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/arcopal-bridal-floral-26')}
                  className="px-4 py-2 rounded-xl bg-white text-[var(--brand-text)] hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده سرویس رز آنتیک
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('bridal');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  همه سرویس‌های جهیزیه
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-[#f4f3f5] overflow-hidden shadow-xl shrink-0 border border-white/20">
              <img
                src={floralSetImg}
                alt="سرویس آرکوپال جهیزیه طرح رز آنتیک"
                loading="lazy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Serving & Bridal Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>مشاهده این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F4F3F5] shrink-0 overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="پذیرایی، جهیزیه و طرح‌های خاص"
              subtitle="ست‌های دسر، میوه‌خوری و ظروف طرح‌دار"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('serving');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={servingAndBridal} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Tableware Houses Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
