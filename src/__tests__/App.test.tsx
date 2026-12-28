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

  it('renders identity, headline, tech carousel, and switches languages between ES and EN', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getAllByText(/Sergio Campos Delgado/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByAltText('Sergio Campos Delgado').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('React').length).toBeGreaterThan(0);
    expect(screen.queryByText(/BotCoin/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/IA y Big Data/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/Ingebau Soluciones de Medida SL/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /Nova Energia Trading SL — LinkedIn/i }),
    ).toHaveAttribute(
      'href',
      'https://www.linkedin.com/company/nova-energ%C3%ADa-trading-sl/home/',
    );
    expect(
      screen.getByRole('link', { name: /Ingebau Soluciones de Medida SL — LinkedIn/i }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/company/ingebau/home/');

    // Explicitly switch to English
    await user.click(screen.getByRole('button', { name: /^en$/i }));
    expect(document.documentElement.lang).toBe('en');
    expect(
      await screen.findByRole('heading', {
        name: /I build real-time software for the energy market/i,
      }),
    ).toBeInTheDocument();

    // Switch back to Spanish
    await user.click(screen.getByRole('button', { name: /^es$/i }));
    expect(document.documentElement.lang).toBe('es');
    expect(
      await screen.findByRole('heading', {
        name: /Desarrollo software en tiempo real para el sector energético/i,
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

  it('switches profile lens and updates the direct CV PDF link by language', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    expect(screen.getByRole('link', { name: /Ver CV \(PDF\)/i })).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Desarrollador_Full_Stack.pdf'),
    );

    await user.click(screen.getByRole('button', { name: /^Mercado Eléctrico$/i }));
    expect(
      await screen.findByRole('heading', {
        name: /Operativa de mercado eléctrico apoyada en datos y código/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ver CV \(PDF\)/i })).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Operador_Mercado.pdf'),
    );

    // Switching to English swaps the PDF target to the EN Market Operator PDF
    await user.click(screen.getByRole('button', { name: /^en$/i }));
    expect(await screen.findByRole('link', { name: /View CV \(PDF\)/i })).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Market_Operator.pdf'),
    );
  });

  it('opens and closes project detail modals for private and open-source projects', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'en');
    render(<App />);

    const detailButtons = screen.getAllByRole('button', { name: /View details/i });
    expect(detailButtons).toHaveLength(4);

    // First project: Energy Trading Platform (private production)
    await user.click(detailButtons[0]);
    const energyDialog = await screen.findByRole('dialog', { name: /Energy Trading Platform/i });
    expect(within(energyDialog).getByText(/Architecture/i)).toBeInTheDocument();
    expect(
      within(energyDialog).getByText(/private for confidentiality reasons/i),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Second project: OCI Auto-Retry (open source)
    await user.click(detailButtons[1]);
    const ociDialog = await screen.findByRole('dialog', { name: /OCI Auto-Retry/i });
    expect(within(ociDialog).getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/SergioCamposDelgado/oci-auto-retry',
    );
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Fourth project: Portfolio Web (open source, self-hosted)
    await user.click(detailButtons[3]);
    const portfolioDialog = await screen.findByRole('dialog', { name: /Portfolio Web/i });
    expect(within(portfolioDialog).getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/SergioCamposDelgado/portfolio',
    );
  });

  it('opens language-appropriate CV PDFs in a new tab from Contact and Navbar', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    const navCv = screen.getByRole('link', { name: /CV PDF/i });
    expect(navCv).toHaveAttribute('target', '_blank');
    expect(navCv).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Desarrollador_Full_Stack.pdf'),
    );

    const fullstackCard = screen.getByRole('link', { name: /Desarrollador Full Stack/i });
    expect(fullstackCard).toHaveAttribute('target', '_blank');
    expect(fullstackCard).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Desarrollador_Full_Stack.pdf'),
    );

    const marketsCard = screen.getByRole('link', { name: /Operador de Mercado Eléctrico/i });
    expect(marketsCard).toHaveAttribute('target', '_blank');
    expect(marketsCard).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Operador_Mercado.pdf'),
    );

    // Switch to English and check EN Developer PDF link
    await user.click(screen.getByRole('button', { name: /^en$/i }));
    expect(await screen.findByRole('link', { name: /Full Stack Developer/i })).toHaveAttribute(
      'href',
      expect.stringContaining('CV_Sergio_Campos_Delgado_Full_Stack_Developer.pdf'),
    );
  });

  it('pauses carousel on manual navigation and shows resume button + contact links', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scd-lang', 'es');
    render(<App />);

    const heroTabs = screen.getByRole('tablist', { name: /Categorías tecnológicas/i });
    const stackTabs = screen.getByRole('tablist', { name: /Categorías del stack/i });

    const nextBtn = screen.getByRole('button', { name: /Siguientes tecnologías/i });
    const prevBtn = screen.getByRole('button', { name: /Tecnologías anteriores/i });
    await user.click(nextBtn);
    expect(within(heroTabs).getByRole('tab', { name: /Backend/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('button', { name: /Reanudar carrusel/i })).toBeInTheDocument();

    await user.click(prevBtn);
    expect(within(heroTabs).getByRole('tab', { name: /Frontend/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await user.click(within(heroTabs).getByRole('tab', { name: /^Cloud$/i }));
    expect(within(heroTabs).getByRole('tab', { name: /^Cloud$/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await user.click(within(heroTabs).getByRole('tab', { name: /^Testing$/i }));
    expect(within(heroTabs).getByRole('tab', { name: /^Testing$/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(await screen.findByText('Bruno')).toBeInTheDocument();

    await user.click(within(stackTabs).getByRole('tab', { name: /^Cloud$/i }));
    expect(within(stackTabs).getByRole('tab', { name: /^Cloud$/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect((await screen.findAllByText("Let's Encrypt")).length).toBeGreaterThan(0);

    await user.click(within(stackTabs).getByRole('tab', { name: /Testing & Ops/i }));
    expect(within(stackTabs).getByRole('tab', { name: /Testing & Ops/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect((await screen.findAllByText('Pytest')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('JUnit').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Vitest').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Bruno').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Git').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Bash').length).toBeGreaterThan(0);

    const whatsappLinks = screen.getAllByRole('link', { name: /WhatsApp/i });
    expect(
      whatsappLinks.some((el) => el.getAttribute('href') === 'https://wa.me/34722381126'),
    ).toBe(true);

    const phoneLinks = screen.getAllByRole('link', { name: /Llamar|\+34 722 38 11 26/i });
    expect(phoneLinks.some((el) => el.getAttribute('href') === 'tel:+34722381126')).toBe(true);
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
    expect(await screen.findByText(/Email copied/i)).toBeInTheDocument();
  });

  it('toggles mobile overlay navigation menu and closes on Escape', async () => {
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
  });
});
