# Self-Hosting on Oracle Cloud ARM64 + Nginx Proxy Manager

This repository ships an **automated ARM64 deployment pipeline** modeled after the same server architecture (`servicios_net` + Nginx Proxy Manager) via `.github/workflows/deploy.yml`, plus an optional manual GitHub Pages workflow (`.github/workflows/deploy-pages.yml`).

---

## Server Setup (one-time)

### 1. Create the isolated stack directory

Never use `-p servicios` or `--remove-orphans` so existing sibling services (`npm`, `dozzle`, etc.) are never touched.

```bash
mkdir -p /home/ubuntu/servicios/services/portfolio
```

Copy `docker-compose.prod.yml` as `docker-compose.yml` inside that directory:

```bash
cd /home/ubuntu/servicios/services/portfolio
# Paste docker-compose.prod.yml contents into docker-compose.yml
docker compose -p portfolio up -d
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

- `DEPLOY_PATH` — Defaults to `/home/ubuntu/servicios/services/portfolio`
- `GHCR_USER` — Defaults to repository owner (`SergioCamposDelgado`)
