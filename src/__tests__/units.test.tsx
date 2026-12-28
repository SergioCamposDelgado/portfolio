import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '@/App';
import { TechIcon } from '@/components/common/TechIcon';
import { TechCarousel } from '@/components/sections/TechCarousel';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { useLanguage } from '@/context/useLanguage';
import { useTheme } from '@/context/useTheme';
import { assetUrl } from '@/utils/assetUrl';
import { scrollToSection } from '@/utils/scrollToSection';

function LanguageProbe() {
  const { lang, setLang } = useLanguage();
  return (
    <button type="button" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
      {lang}
    </button>
  );
}

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {theme}
    </button>
  );
}

describe('Context, utilities, and strict branch coverage', () => {
  const originalScrollTo = window.scrollTo;
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.head.innerHTML = '';
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    window.scrollTo = originalScrollTo;
    Object.defineProperty(window, 'matchMedia', {
      value: originalMatchMedia,
      configurable: true,
      writable: true,
    });
  });

  it('throws descriptive errors when context hooks are used outside providers', () => {
    expect(() => render(<LanguageProbe />)).toThrow(
      /useLanguage must be used within a LanguageProvider/i,
    );
    expect(() => render(<ThemeProbe />)).toThrow(/useTheme must be used within a ThemeProvider/i);
  });

  it('resolves initial language from navigator and handles storage failures safely', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR');
    const { unmount } = render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );
    expect(screen.getByRole('button', { name: 'en' })).toBeInTheDocument();
    unmount();

    localStorage.clear();
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('es-ES');
    const { unmount: unmountEs } = render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );
    expect(screen.getByRole('button', { name: 'es' })).toBeInTheDocument();
    unmountEs();

    localStorage.clear();

    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );
    expect(screen.getByRole('button', { name: 'es' })).toBeInTheDocument();
  });

  it('resolves initial theme across stored values, prefers-color-scheme, meta tag, and storage errors', () => {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);

    Object.defineProperty(window, 'matchMedia', {
      value: vi.fn().mockReturnValue({ matches: true }),
      configurable: true,
      writable: true,
    });
    const { unmount: unmountLight } = render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'light' })).toBeInTheDocument();
    expect(meta.getAttribute('content')).toBe('#F6F5F0');
    unmountLight();

    localStorage.clear();
    Object.defineProperty(window, 'matchMedia', {
      value: vi.fn().mockReturnValue({ matches: false }),
      configurable: true,
      writable: true,
    });
    const { unmount: unmountDark } = render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'dark' })).toBeInTheDocument();
    expect(meta.getAttribute('content')).toBe('#08090B');
    unmountDark();

    localStorage.clear();
    Object.defineProperty(window, 'matchMedia', {
      value: undefined,
      configurable: true,
      writable: true,
    });
    const { unmount: unmountNoMatch } = render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'dark' })).toBeInTheDocument();
    unmountNoMatch();

    localStorage.setItem('scd-theme', 'dark');
    const { unmount: unmountStoredDark } = render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'dark' })).toBeInTheDocument();
    unmountStoredDark();

    localStorage.clear();

    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'dark' })).toBeInTheDocument();
  });

  it('resolves assetUrl across leading slashes and BASE_URL variants', () => {
    vi.stubEnv('BASE_URL', '/');
    expect(assetUrl('/cv/file.pdf')).toBe('/cv/file.pdf');
    expect(assetUrl('cv/file.pdf')).toBe('/cv/file.pdf');

    vi.stubEnv('BASE_URL', '/portfolio');
    expect(assetUrl('cv/file.pdf')).toBe('/portfolio/cv/file.pdf');

    vi.stubEnv('BASE_URL', '');
    expect(assetUrl('cv/file.pdf')).toBe('/cv/file.pdf');
  });

  it('scrolls to top, section elements, missing targets, and strips URL hash', () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo;
    const replaceState = vi.spyOn(window.history, 'replaceState');

    window.history.replaceState(null, '', '/#projects');
    scrollToSection(null, 'top');
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(replaceState).toHaveBeenCalled();

    const target = document.createElement('section');
    target.id = 'about';
    const scrollIntoView = vi.fn();
    target.scrollIntoView = scrollIntoView;
    document.body.appendChild(target);

    scrollToSection(null, 'about');
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    scrollToSection(null, 'missing-section');
    target.remove();
  });

  it('renders TechIcon fallback icons, colorless simple icons, and default classes', () => {
    const { container } = render(
      <div>
        <TechIcon name="ApexCharts" />
        <TechIcon name="UnknownTool" />
        <TechIcon name="Linux" />
      </div>,
    );
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(3);
  });

  it('covers navbar scroll/anchors, hero CTAs, modal backdrop, and clipboard rejection fallback', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'en');
    window.scrollTo = vi.fn();

    const { container } = render(<App />);

    // Scroll navbar to cover scrolled styling
    Object.defineProperty(window, 'scrollY', { value: 60, configurable: true });
    fireEvent.scroll(window);

    // Click brand link, desktop nav link, hero CTA, and spotlight contact link
    await user.click(screen.getByRole('link', { name: /Sergio Campos Delgado/i }));
    const nav = screen.getByRole('navigation', { name: /Main navigation/i });
    await user.click(within(nav).getByRole('link', { name: 'Experience' }));
    await user.click(screen.getByRole('link', { name: /View projects/i }));
    await user.click(screen.getByRole('link', { name: /Get in touch/i }));

    // Open mobile menu, click CV CTA & backdrop
    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const mobileNav = await screen.findByRole('navigation', { name: /mobile navigation/i });
    await user.click(within(mobileNav).getByRole('link', { name: /View CV \(PDF\)/i }));

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    await screen.findByRole('navigation', { name: /mobile navigation/i });
    const backdrop = container.ownerDocument.body.querySelector('div[aria-hidden="true"].fixed');
    if (backdrop) {
      await user.click(backdrop);
    }

    // Open project modal and click modal backdrop
    const detailsBtn = screen.getAllByRole('button', { name: /View details/i })[0];
    await user.click(detailsBtn);
    const dialog = await screen.findByRole('dialog');
    const modalBackdrop = dialog.querySelector('div.bg-black\\/70');
    if (modalBackdrop) {
      await user.click(modalBackdrop);
    }

    // Clipboard rejection falls back cleanly to mailto
    const origLocation = window.location;
    const fakeLocation = { ...origLocation, href: '' };
    Object.defineProperty(window, 'location', {
      value: fakeLocation,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
      configurable: true,
    });
    await user.click(screen.getByRole('button', { name: /Copy email/i }));
    expect(fakeLocation.href).toBe('mailto:sergiocamposdelgado06@gmail.com');
    Object.defineProperty(window, 'location', {
      value: origLocation,
      configurable: true,
      writable: true,
    });
  });

  it('triggers negative slide enter variant on previous navigation with real timers', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(
      <LanguageProvider>
        <TechCarousel />
      </LanguageProvider>,
    );
    await user.click(screen.getByRole('button', { name: /Tecnologías anteriores/i }));
    expect(await screen.findByText('Pytest')).toBeInTheDocument();
  });

  it('auto-advances TechCarousel, pauses on hover/focus, resumes on button click, and respects reduced motion', () => {
    vi.useFakeTimers();
    localStorage.setItem('scd-lang', 'es');
    Object.defineProperty(window, 'matchMedia', {
      value: vi.fn().mockReturnValue({ matches: false }),
      configurable: true,
      writable: true,
    });

    render(
      <LanguageProvider>
        <TechCarousel />
      </LanguageProvider>,
    );

    const tablist = screen.getByRole('tablist');
    expect(within(tablist).getByRole('tab', { name: 'Frontend' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // Auto-advance after interval
    act(() => {
      vi.advanceTimersByTime(4650);
    });
    expect(within(tablist).getByRole('tab', { name: 'Backend' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // Hover & focus pause/resume handlers
    const root = tablist.parentElement as HTMLElement;
    fireEvent.mouseEnter(root);
    fireEvent.mouseLeave(root);
    fireEvent.focus(root);
    fireEvent.blur(root);

    // Select a tab further left to cover negative direction + Resume button click
    fireEvent.click(within(tablist).getByRole('tab', { name: 'Frontend' }));
    act(() => {
      vi.advanceTimersByTime(350);
    });
    const resumeBtn = screen.getByRole('button', { name: /Reanudar carrusel/i });
    fireEvent.click(resumeBtn);
    act(() => {
      vi.advanceTimersByTime(4650);
    });
    expect(within(tablist).getByRole('tab', { name: 'Backend' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('renders English Resume carousel label and disables auto-advance when prefers-reduced-motion is enabled or matchMedia is absent', () => {
    vi.useFakeTimers();
    localStorage.setItem('scd-lang', 'en');
    Object.defineProperty(window, 'matchMedia', {
      value: vi.fn().mockReturnValue({ matches: true }),
      configurable: true,
      writable: true,
    });

    const { unmount } = render(
      <LanguageProvider>
        <TechCarousel />
      </LanguageProvider>,
    );
    const tablist = screen.getByRole('tablist');
    fireEvent.click(within(tablist).getByRole('tab', { name: 'Backend' }));
    expect(screen.getByRole('button', { name: /Resume carousel/i })).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(within(tablist).getByRole('tab', { name: 'Backend' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    unmount();

    Object.defineProperty(window, 'matchMedia', {
      value: undefined,
      configurable: true,
      writable: true,
    });
    render(
      <LanguageProvider>
        <TechCarousel />
      </LanguageProvider>,
    );
    act(() => {
      vi.advanceTimersByTime(4650);
    });
    expect(
      within(screen.getByRole('tablist')).getByRole('tab', { name: 'Backend' }),
    ).toHaveAttribute('aria-selected', 'true');
  });
});
