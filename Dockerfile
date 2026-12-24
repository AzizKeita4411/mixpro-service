# syntax=docker/dockerfile:1
# ─────────────────────────────────────────────────────────────────────────────
#  MIXPRO-SERVICE — image de production (site vitrine statique)
#
#  Construction :
#    docker build \
#      --build-arg NEXT_PUBLIC_SITE_URL=https://www.mixpro-service.com \
#      --build-arg NEXT_PUBLIC_WHATSAPP_NUMBER=2250102030405 \
#      -t mixpro-service .
#
#  Exécution :
#    docker run -d --name mixpro-service -p 8080:80 --restart unless-stopped mixpro-service
#
#  Les variables NEXT_PUBLIC_* sont figées à la compilation (build) :
#  elles doivent être passées en --build-arg, pas seulement en -e à l’exécution.
# ─────────────────────────────────────────────────────────────────────────────

# ── Étape 1 : compilation ────────────────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Déclaration des variables publiques (valeurs par défaut : voir .env.example)
ARG NEXT_PUBLIC_SITE_URL=https://www.mixpro-service.com
ARG NEXT_PUBLIC_CONTACT_EMAIL=contact@mixpro-service.com
ARG NEXT_PUBLIC_CONTACT_PHONE=
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=
ARG NEXT_PUBLIC_CONTACT_ADDRESS=
ARG NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=
ARG NEXT_PUBLIC_SOCIAL_LINKEDIN=
ARG NEXT_PUBLIC_SOCIAL_FACEBOOK=
ARG NEXT_PUBLIC_SOCIAL_INSTAGRAM=
ARG NEXT_PUBLIC_SOCIAL_X=
ARG NEXT_PUBLIC_SOCIAL_GITHUB=
ARG NEXT_PUBLIC_SOCIAL_YOUTUBE=
ARG NEXT_PUBLIC_PLAUSIBLE_DOMAIN=

ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_PUBLIC_CONTACT_PHONE=$NEXT_PUBLIC_CONTACT_PHONE \
    NEXT_PUBLIC_WHATSAPP_NUMBER=$NEXT_PUBLIC_WHATSAPP_NUMBER \
    NEXT_PUBLIC_CONTACT_ADDRESS=$NEXT_PUBLIC_CONTACT_ADDRESS \
    NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=$NEXT_PUBLIC_CONTACT_FORM_ENDPOINT \
    NEXT_PUBLIC_SOCIAL_LINKEDIN=$NEXT_PUBLIC_SOCIAL_LINKEDIN \
    NEXT_PUBLIC_SOCIAL_FACEBOOK=$NEXT_PUBLIC_SOCIAL_FACEBOOK \
    NEXT_PUBLIC_SOCIAL_INSTAGRAM=$NEXT_PUBLIC_SOCIAL_INSTAGRAM \
    NEXT_PUBLIC_SOCIAL_X=$NEXT_PUBLIC_SOCIAL_X \
    NEXT_PUBLIC_SOCIAL_GITHUB=$NEXT_PUBLIC_SOCIAL_GITHUB \
    NEXT_PUBLIC_SOCIAL_YOUTUBE=$NEXT_PUBLIC_SOCIAL_YOUTUBE \
    NEXT_PUBLIC_PLAUSIBLE_DOMAIN=$NEXT_PUBLIC_PLAUSIBLE_DOMAIN \
    NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# ── Étape 2 : serveur Nginx minimal ──────────────────────────────────────────
FROM nginx:1.27-alpine AS runner

LABEL org.opencontainers.image.title="MIXPRO-SERVICE — site vitrine" \
      org.opencontainers.image.description="Site vitrine statique de MIXPRO-SERVICE (Next.js exporté en HTML/CSS/JS)." \
      org.opencontainers.image.licenses="Proprietary"

# Configuration Nginx (cache, compression, en-têtes de sécurité, 404)
COPY nginx.conf.example /etc/nginx/conf.d/default.conf
# Site généré
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
