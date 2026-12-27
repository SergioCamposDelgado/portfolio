# Self-Hosting on Oracle Cloud ARM64 + Nginx Proxy Manager

This repository ships **two** automated deployment targets out of the box:

1. **GitHub Pages (zero-config, live immediately):** `.github/workflows/deploy-pages.yml`
2. **Oracle Cloud ARM64 Docker Server (`servicios_net` + NPM):** `.github/workflows/deploy-server.yml`

---

## Server Setup (one-time)

### 1. Create the isolated stack directory

Never use `-p servicios` or `--remove-orphans` so existing services (`npm`, `dozzle`, `botcoin`, `pufferpanel`) are never touched.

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

- **Domain Names:** e.g. `portfolio.grecoxyt.dpdns.org` (or your custom domain)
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

_(No `GHCR_TOKEN` is required if this repository stays public and the GHCR package visibility is set to public.)_

**Variables (optional):**

- `DEPLOY_PATH` — Defaults to `/home/ubuntu/servicios/services/portfolio`
