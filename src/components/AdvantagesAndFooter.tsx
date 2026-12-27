import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronUp,
  ChevronDown,
  Sparkles,
  Palette,
  Layers,
  HeartHandshake,
  SlidersHorizontal,
  ShieldCheck,
  MapPin,
  Phone,
  Instagram,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

const HIGHLIGHTS = [
  {
    id: 'h-1',
    title: 'عرضه تخصصی',
    desc: 'تمرکز بر ظروف آرکوپال و اوپال',
    icon: Sparkles,
  },
  {
    id: 'h-2',
    title: 'تنوع طرح و رنگ',
    desc: 'از کلاسیک زرشکی تا مشکی مدرن',
    icon: Palette,
  },
  {
    id: 'h-3',
    title: 'تعداد پارچه شفاف',
    desc: 'درج دقیق اقلام هر سرویس',
    icon: Layers,
  },
  {
    id: 'h-4',
    title: 'مناسب جهیزیه',
    desc: 'ست‌های هماهنگ ۶ و ۱۲ نفره',
    icon: HeartHandshake,
  },
  {
    id: 'h-5',
    title: 'فیلتر هوشمند',
    desc: 'جستجو بر اساس رنگ، برند و قیمت',
    icon: SlidersHorizontal,
  },
  {
    id: 'h-6',
    title: 'سبد خرید ماندگار',
    desc: 'ذخیره خودکار در مرورگر شما',
    icon: ShieldCheck,
  },
];

interface FooterAccordionGroup {
  id: string;
  title: string;
  links: { label: string; category?: CategoryId; productId?: string; action?: 'info' | 'mag' }[];
}

const FOOTER_GROUPS: FooterAccordionGroup[] = [
  {
    id: 'fg-categories',
    title: 'دسته‌بندی محصولات',
    links: CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
      label: c.title,
      category: c.id,
    })),
  },
  {
    id: 'fg-featured',
    title: 'سرویس‌های منتخب',
    links: [
      { label: 'سرویس ۲۶ پارچه حاشیه‌زرشکی', productId: 'arcopal-burgundy-26' },
      { label: 'اوپال مشکی براق ۱۹ پارچه', productId: 'arcopal-obsidian-black-19' },
      { label: 'سرویس جهیزیه رز آنتیک', productId: 'arcopal-bridal-floral-26' },
      { label: 'ست پذیرایی شامپاینی ۱۰ پارچه', productId: 'arcopal-dessert-hospitality-set' },
    ],
  },
  {
    id: 'fg-guide',
    title: 'راهنما و ارتباط',
    links: [
      { label: 'مجله و راهنمای نگهداری', action: 'mag' },
      { label: 'آدرس و تلفن‌های فروشگاه', action: 'info' },
      { label: 'مشاهده کارت ویزیت گالری', action: 'info' },
    ],
  },
];

export function AdvantagesAndFooter() {
  const navigate = useNavigate();
  const { setActiveCategory, setIsPreviewInfoOpen } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string | null>('fg-categories');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (item: FooterAccordionGroup['links'][number]) => {
    if (item.productId) {
      navigate(`/product/${item.productId}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.category) {
      setActiveCategory(item.category);
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (item.action === 'mag') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('magazine-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setIsPreviewInfoOpen(true);
    }
  };

  return (
    <>
      {/* Storefront Highlights Strip */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
            <h2 className="text-base sm:text-xl font-extrabold text-[var(--brand-text)] whitespace-nowrap">
              مزیت‌های خرید از {BRAND.persianName}
            </h2>
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] p-3.5 sm:p-5 flex flex-col items-center text-center shadow-xs"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[var(--brand-text)]">
                    {item.title}
                  </h3>
                  <p className="hidden sm:block text-[11px] text-[var(--brand-muted)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Curved-Notch Footer with Safe Area Padding for Mobile Bottom Bar */}
      <footer className="relative bg-[var(--brand-dark)] text-slate-200 mt-4 pt-6 pb-24 md:pb-8">
        {/* Desktop Curved White Notch for "بازگشت به بالا" */}
        <div className="hidden md:flex justify-center -mt-6 mb-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="bg-[var(--brand-background)] text-[var(--brand-text)] hover:text-[var(--brand-primary)] rounded-b-2xl px-6 py-2.5 inline-flex items-center gap-2 text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Brand Bar + Mobile Back-to-Top */}
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
            <Link to="/" onClick={scrollToTop}>
              <BrandLogo tone="light" />
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
            >
              <span>برگشت به بالا</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop Columns vs Mobile Accordions */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 py-7">
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-sm font-bold text-white">
                {BRAND.persianName} ({BRAND.subLabel}) — {BRAND.domainTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                {BRAND.description}
              </p>

              <div className="pt-2 space-y-1.5 text-xs text-rose-100/85">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-300" />
                  <span>{BRAND.contact.address}</span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-rose-300" />
                  <span dir="ltr">
                    {BRAND.contact.landlines[0]} · {BRAND.contact.mobiles[0]}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5 shrink-0 text-rose-300" />
                  <span dir="ltr">@{BRAND.contact.instagramHandle}</span>
                </p>
              </div>
            </div>

            {/* Desktop Link Columns */}
            <div className="hidden md:grid md:col-span-7 grid-cols-3 gap-6">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.id}>
                  <h4 className="text-sm font-bold text-white mb-3">{group.title}</h4>
                  <ul className="space-y-2">
                    {group.links.map((lnk) => (
                      <li key={lnk.label}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(lnk)}
                          className="text-xs text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-rose-400"
                            aria-hidden="true"
                          />
                          <span>{lnk.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile Accordion Link Groups */}
            <div className="md:hidden space-y-2.5">
              {FOOTER_GROUPS.map((group) => {
                const isOpen = openAccordion === group.id;
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl bg-white/10 overflow-hidden border border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : group.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-white cursor-pointer"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="px-4 pb-3 space-y-2 border-t border-white/10 pt-2.5">
                        {group.links.map((lnk) => (
                          <li key={lnk.label}>
                            <button
                              type="button"
                              onClick={() => handleLinkClick(lnk)}
                              className="text-xs text-slate-200 hover:text-white w-full text-right py-1 cursor-pointer"
                            >
                              {lnk.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Required Small Design Preview Disclaimer */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <p>{BRAND.previewNotice}</p>
            <p dir="ltr" className="text-rose-200/70">
              {BRAND.latinName} · {BRAND.contact.instagramHandle}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
