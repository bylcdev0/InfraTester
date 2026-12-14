# Política de Segurança

## Versões Suportadas

| Versão | Suporte |
|--------|---------|
| Latest (main) | ✅ |
| Anterior | ❌ |

Como este é um projeto **client-side only** sem backend, banco de dados ou dependências externas (exceto APIs nativas do navegador), a superfície de ataque é mínima.

## Reportando Vulnerabilidades

**Não abra issues públicos** para vulnerabilidades de segurança.

Envie um email para: **security@github.com** (ou via [GitHub Security Advisories](https://github.com/bylcdev0/InfraTester/security/advisories/new))

Inclua:
- Descrição da vulnerabilidade
- Passos para reproduzir
- Impacto potencial
- Sugestão de correção (se tiver)

Responderemos em até **72 horas**.

## Medidas de Segurança Implementadas

### Content Security Policy (CSP)
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data:;
  connect-src 'self' https://www.google.com https://cloudflare.com https://www.msftconnecttest.com;
  media-src 'self' blob:;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
">
```

### Permissions Policy
```html
<meta http-equiv="Permissions-Policy" content="
  accelerometer=(),
  camera=(self),
  clipboard-read=(),
  clipboard-write=(),
  geolocation=(),
  gyroscope=(),
  hid=(),
  microphone=(self),
  midi=(),
  payment=(),
  publickey-credentials-get=(),
  usb=()
">
```

### Outras Medidas
- ✅ **HTTPS obrigatório** — GitHub Pages força HTTPS
- ✅ **Zero backend** — Sem superfície de ataque server-side
- ✅ **Zero dependências** — Sem supply chain attacks
- ✅ **Zero cookies/tracking** — Privacy by design
- ✅ **Cleanup automático** — Streams paradas no `beforeunload`
- ✅ **CSP nonce-ready** — Pronto para nonces se necessário
- ✅ **Subresource Integrity ready** — Para CDN externo futuro

## APIs Sensíveis Utilizadas

| API | Permissão | Uso |
|-----|-----------|-----|
| `getUserMedia` | Camera + Microfone | Teste de hardware |
| `MediaRecorder` | Microfone | Gravação de áudio |
| `Web Audio API` | Nenhuma (após gesture) | Tom de teste + visualizer |
| `navigator.bluetooth` | Bluetooth | Scan de dispositivos |
| `fetch` | Nenhuma | Latência de rede |

Todas exigem **interação do usuário** (gesture) e **contexto seguro (HTTPS)**.

## Atualizações de Segurança

- **Dependabot** configurado para GitHub Actions semanal
- **Sem dependências npm** — zero supply chain risk
- **Monitoramento** via GitHub Security Advisories

---

**Última atualização:** Dezembro 2024  
**Versão:** 1.0