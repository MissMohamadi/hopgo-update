import { Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/src/components/BrandLogo';
import { PWAInstallButton } from '@/src/components/PWAInstallButton';

export function LandingFooter() {
  return (
    <footer className="border-t border-plum-800/8 bg-[#f4f5f2] pt-14 pb-8 pb-safe dark:border-cream/10 dark:bg-plum-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="sm" />
            <p className="max-w-xs text-sm leading-7 text-plum-800/68 dark:text-cream/70">
              هاپگو پلتفرمی مورد اعتماد برای متصل کردن صاحبان سگ و گربه به داگ واکرها و مراقبین
              مطمئن در سراسر ایران.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: 'اینستاگرام', icon: Instagram, to: '/#top' },
                { label: 'تلگرام', icon: Send, to: '/#top' },
                { label: 'پیام', icon: MessageCircle, to: '/login' },
                { label: 'ایمیل', icon: Mail, to: '/privacy' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    to={social.to}
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-plum-800/12 bg-white text-plum-800/75 transition-colors hover:border-mint hover:text-mint-700 dark:border-cream/15 dark:bg-plum-900 dark:text-cream/75"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
            <div className="pt-1">
              <PWAInstallButton label="نصب نسخه‌ی موبایل" />
            </div>
          </div>

          {/* 4 link columns matching all 3 uploaded designs */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-sm font-extrabold text-plum-900 dark:text-cream">محصول</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-plum-800/68 dark:text-cream/70">
                <li>
                  <Link to="/owner" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    یافتن داگ واکر
                  </Link>
                </li>
                <li>
                  <Link to="/walker" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    داگ واکر شوید
                  </Link>
                </li>
                <li>
                  <Link to="/owner#meal-calculator" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    محاسبه‌گر غذا
                  </Link>
                </li>
                <li>
                  <Link to="/walker#income-estimator" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    برآورد درآمد
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-plum-900 dark:text-cream">شرکت</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-plum-800/68 dark:text-cream/70">
                <li>
                  <Link to="/#why-hopgo" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    درباره ما
                  </Link>
                </li>
                <li>
                  <Link to="/#how-it-works" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    چطور کار می‌کند
                  </Link>
                </li>
                <li>
                  <Link to="/walker" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    بررسی محله‌ها
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    تماس با ما
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-plum-900 dark:text-cream">پشتیبانی</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-plum-800/68 dark:text-cream/70">
                <li>
                  <Link to="/#faq" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    سوالات متداول
                  </Link>
                </li>
                <li>
                  <Link to="/#why-hopgo" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    ایمنی و امنیت
                  </Link>
                </li>
                <li>
                  <Link to="/owner" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    راهنمای استفاده
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    مرکز کمک
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-plum-900 dark:text-cream">قوانین</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-plum-800/68 dark:text-cream/70">
                <li>
                  <Link to="/privacy" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    حریم خصوصی
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    شرایط استفاده
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="inline-flex min-h-[36px] items-center hover:text-coral-700 dark:hover:text-coral">
                    سیاست بازپرداخت
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-2 border-t border-plum-800/8 pt-6 text-center text-xs text-plum-800/58 dark:border-cream/10 dark:text-cream/60">
          <p>© ۱۴۰۵ هاپگو. تمامی حقوق محفوظ است.</p>
          <p>
            <a
              href="https://missmohamadi.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-plum-900 no-underline hover:no-underline hover:text-mint-700 transition-colors dark:text-cream dark:hover:text-mint-200"
            >
              طراحی و توسعه توسط تیم نواکد
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
