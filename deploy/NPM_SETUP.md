# Self-Hosting on Oracle Cloud ARM64 + Nginx Proxy Manager

This repository ships an **automated ARM64 deployment pipeline** modeled after the same server architecture (`servicios_net` + Nginx Proxy Manager) via `.github/workflows/deploy.yml`, plus an optional manual GitHub Pages workflow (`.github/workflows/deploy-pages.yml`).

---

## Server Setup (one-time)

### 1. Register the service inside `/home/ubuntu/servicios`

Never use `--remove-orphans` so sibling services (`npm`, `dozzle`, `pufferpanel`) are never touched, and include it in `/home/ubuntu/servicios/docker-compose.yml` so Dozzle groups `portfolio-web` inside `servicios`:

```bash
mkdir -p /home/ubuntu/servicios/services/portfolio
# Copy docker-compose.prod.yml into /home/ubuntu/servicios/services/portfolio/docker-compose.yml
# Add `- services/portfolio/docker-compose.yml` under `include:` in /home/ubuntu/servicios/docker-compose.yml
cd /home/ubuntu/servicios
docker compose -p servicios up -d --no-deps portfolio
```

### 2. Add a Proxy Host in Nginx Proxy Manager (`npm`)

- **Domain Names:** e.g. `sergiocampos.es` (or your custom domain)
- **Scheme:** `http`
- **Forward Hostname / IP:** `portfolio-web`
- **Forward Port:** `80`
- **Block Common Exploits:** ON
- **SSL Tab:** Request a Let's Encrypt certificate and enable **Force SSL** + **HTTP/2 Support**

### 3. Configure GitHub Secrets & Variables

In **Repository Settings → Secrets and variables → Actions**:

**Secrets:**

- `SERVER_HOST` — Server IP or hostname
- `SERVER_USER` — `ubuntu`
- `SERVER_PORT` — `22` (or custom SSH port)
- `SERVER_SSH_KEY` — Dedicated CI/CD private SSH key
- `GHCR_TOKEN` — Optional PAT (`read:packages`) if the GHCR package/repository is private

**Variables (optional):**

- `DEPLOY_PATH` — Defaults to `/home/ubuntu/servicios`
- `GHCR_USER` — Defaults to repository owner (`SergioCamposDelgado`)
