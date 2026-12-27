import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '@/App';

describe('Portfolio App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = 'dark';
    document.documentElement.lang = 'es';
  });

  it('renders identity, headline, and switches languages between ES and EN', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getAllByText(/Sergio Campos Delgado/i).length).toBeGreaterThan(0);

    // Explicitly switch to English
    await user.click(screen.getByRole('button', { name: /^en$/i }));
    expect(document.documentElement.lang).toBe('en');
    expect(
      await screen.findByRole('heading', {
        name: /I build real-time systems that handle energy, money, and mission-critical data/i,
      }),
    ).toBeInTheDocument();

    // Switch back to Spanish
    await user.click(screen.getByRole('button', { name: /^es$/i }));
    expect(document.documentElement.lang).toBe('es');
    expect(
      await screen.findByRole('heading', {
        name: /Construyo sistemas en tiempo real que operan dinero, energía y datos críticos/i,
      }),
    ).toBeInTheDocument();
  });

  it('toggles dark and light themes and persists preference', async () => {
    const user = userEvent.setup();
    render(<App />);

    const themeBtn = screen.getByRole('button', { name: /switch to light mode/i });
    await user.click(themeBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('scd-theme')).toBe('light');

    const backToDark = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(backToDark);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('scd-theme')).toBe('dark');
  });

  it('switches profile lens between Full Stack and Energy Markets', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Mercado Eléctrico/i }));
    expect(
      await screen.findByRole('heading', {
        name: /Operativa de mercado eléctrico reforzada con ingeniería de datos/i,
      }),
    ).toBeInTheDocument();
  });

  it('filters projects and opens/closes the architecture case-study modal', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'en');
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'DevOps & Cloud' }));
    expect(screen.getByText('OCI Auto-Retry')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('MusicStream')).not.toBeInTheDocument();
    });

    const inspectButtons = screen.getAllByRole('button', { name: /Inspect case study/i });
    await user.click(inspectButtons[0]);

    const botcoinDialog = await screen.findByRole('dialog', { name: /BotCoin/i });
    expect(within(botcoinDialog).getByText(/Architecture/i)).toBeInTheDocument();
    expect(within(botcoinDialog).getByText(/not publicly available/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    await user.click(inspectButtons[1]);
    const ociDialog = await screen.findByRole('dialog', { name: /OCI Auto-Retry/i });
    expect(within(ociDialog).getByRole('link', { name: /Source code/i })).toHaveAttribute(
      'href',
      'https://github.com/SergioCamposDelgado/oci-auto-retry',
    );

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('opens the CV download modal with both tailored PDF options', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Descargar CV/i }));

    const dialog = await screen.findByRole('dialog', { name: /Descargar currículum/i });
    const links = within(dialog).getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_FullStack.pdf'),
    );
    expect(links[1]).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Operador_Electrico.pdf'),
    );
  });

  it('copies email to clipboard with visual confirmation', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'en');
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);
    await user.click(screen.getByRole('button', { name: /Copy email/i }));

    expect(writeText).toHaveBeenCalledWith('sergiocamposdelgado06@gmail.com');
    expect(await screen.findByText(/Email copied!/i)).toBeInTheDocument();
  });

  it('toggles mobile overlay navigation menu', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'en');
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const mobileNav = await screen.findByRole('navigation', { name: /mobile navigation/i });
    expect(within(mobileNav).getByRole('link', { name: 'Projects' })).toBeInTheDocument();

    await user.click(within(mobileNav).getByRole('link', { name: 'Projects' }));
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /mobile navigation/i }),
      ).not.toBeInTheDocument();
    });

    // Re-open mobile menu and open CV modal from mobile drawer
    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const mobileNavAgain = await screen.findByRole('navigation', { name: /mobile navigation/i });
    await user.click(within(mobileNavAgain).getByRole('button', { name: /Download CV/i }));
    expect(await screen.findByRole('dialog', { name: /Download resume/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('closes mobile menu on Escape and supports Navbar CV button', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    expect(
      await screen.findByRole('navigation', { name: /mobile navigation/i }),
    ).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /mobile navigation/i }),
      ).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /CV PDF/i }));
    expect(
      await screen.findByRole('dialog', { name: /Descargar currículum/i }),
    ).toBeInTheDocument();
  });
});
