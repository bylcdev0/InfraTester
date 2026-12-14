<div align="center">

# InfraTester

**Teste completo de componentes físicos do computador em uma única página web.**

[![Deploy](https://github.com/bylcdev0/InfraTester/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/bylcdev0/InfraTester/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

**[🌐 Demo Online](https://bylcdev0.github.io/InfraTester/)** •
[🐛 Report Bug](https://github.com/bylcdev0/InfraTester/issues) •
[💡 Request Feature](https://github.com/bylcdev0/InfraTester/issues) •
[📖 Documentação](#-documentação)

</div>

---

## 🎯 Sobre o Projeto

**InfraTester** é uma ferramenta web **open-source**, **privada** e **sem backend** para diagnosticar componentes físicos do seu computador. Tudo roda no navegador — sem instalação, sem cadastro, sem dados saindo do seu dispositivo.

> **Ideal para:** técnicos de TI, gamers, entusiastas de hardware, suporte remoto, verificações de garantia.

---

## ✨ Funcionalidades

| Componente | O que testa | Destaque |
|------------|-------------|----------|
| ⌨️ **Teclado ABNT2** | 104+ teclas, layout físico real contínuo (stagger), numpad integrado, cluster navegação, setas inverso-T | Ghosting detection, progresso 0-100%, tema claro/escuro |
| 🖱️ **Mouse** | Cliques (L/R/M/X1/X2), rolagem, movimento, coordenadas em tempo real | Stage interativo, feedback visual imediato |
| 📷 **Câmera** | Preview 16:9, troca de dispositivo, resolução | Controles agrupados, status visual |
| 🔊 **Áudio** | Saída (tom 440Hz), Entrada (gravação + playback + visualizer 32 barras) | MediaRecorder nativo, SNR visual |
| 📶 **Bluetooth** | Disponibilidade do adaptador, scan de dispositivos | Web Bluetooth API, device info |
| 📡 **WiFi / Rede** | DNS, latência (Google, Cloudflare, Microsoft), conectividade | Fallback para tracert via HTTP |

---

## 🛡️ Privacidade & Segurança

| Aspecto | Implementação |
|---------|---------------|
| **Zero backend** | 100% client-side — nenhum dado sai do navegador |
| **CSP rigoroso** | `script-src 'self'`, `connect-src` restrito a endpoints públicos |
| **Permissions Policy** | Camera, microphone, bluetooth, usb restritos a `self` |
| **HTTPS obrigatório** | Funciona em `localhost` ou HTTPS (GitHub Pages ✅) |
| **Cleanup automático** | Streams de mídia paradas ao sair da página |
| **Zero analytics/tracking** | Zero cookies, zero third-party scripts |

---

## 🚀 Acesso Rápido

### 🌐 Demo Online
**[https://bylcdev0.github.io/InfraTester/](https://bylcdev0.github.io/InfraTester/)**

### 💻 Local (Desenvolvimento)
```bash
# Clone
git clone https://github.com/bylcdev0/InfraTester.git
cd InfraTester

# Servidor local (Python)
python -m http.server 8000
# ou Node.js
npx serve .
# Acesse http://localhost:8000
```

> ⚠️ **Câmera, Microfone, Bluetooth** exigem **HTTPS** ou **localhost**. Use `npx serve --ssl` ou `mkcert` para testar localmente com HTTPS.

---

## 🎮 Como Usar

### ⌨️ Teclado
1. Acesse a seção **Teclado ABNT2**
2. Pressione qualquer tecla → fica **azul** (pressionada)
3. Solte → fica **verde permanente** (testada)
3. Acompanhe **progresso 0→100%** e barra superior

### 🖱️ Mouse
1. Mova o cursor sobre a área tracejada
4. Teste cliques: Esquerdo, Direito, Central, Voltar, Avançar
5. Role a roda, veja coordenadas em tempo real

### 📷 Câmera
1. Clique **"Iniciar câmera"** → concede permissão
2. Veja preview 16:9 em tempo real
3. **"Trocar câmera"** alterna entre dispositivos

### 🔊 Áudio
**Saída:** Clique "Tocar som de teste" → ouve 440Hz
**Entrada:** "Gravar áudio" → fale → "Parar" → "▶ Reproduzir"

### 📶 Bluetooth
1. "Buscar dispositivos" → seleciona no popup do navegador
3. Vê nome e ID do dispositivo conectado

### 📡 WiFi / Rede
1. "Iniciar teste de rede" → mede DNS + latência (Google, Cloudflare, Microsoft)
2. Vê métricas em cards coloridos

---

## 🏗️ Arquitetura

```
InfraTester/
├── index.html              # HTML semântico, CSP, meta tags
├── css/
│   ├── style.css           # Design System completo (tokens, componentes, grid)
│   └── keyboard-ratatype.css # Teclado físico real (stagger, numpad, setas inverso-T)
└── js/
    ├── app.js              # Tema, menu mobile, toast, segurança, init
    ├── keyboard.js         # Layout ABNT2 8 linhas contínuas, stagger, numpad integrado
    ├── mouse.js            # Stage interativo, 5 botões, coordenadas live
    ├── camera.js           # getUserMedia, troca dispositivo, preview
    ├── audio.js            # Web Audio API + MediaRecorder + visualizer
    ├── bluetooth.js        # Web Bluetooth API, scan, device info
    └── wifi.js             # Fetch HEAD no-cors, DNS + latência
```

### Stack
- **Vanilla HTML/CSS/JS** — zero dependências, zero build step
- **CSS Custom Properties** — design tokens, tema claro/escuro nativo
- **ES Modules pattern (IIFE)** — encapsulamento, sem poluição global
- **Progressive Enhancement** — funcionalidades degradam graciosamente

---

## 🎨 Design System

### Cores (Light/Dark automático)
```css
:root {
  --color-primary: #3b82f6;    /* Azul */
  --color-accent: #10b981;     /* Verde */
  --color-warning: #f59e0b;    /* Amarelo */
  --color-danger: #ef4444;     /* Vermelho */
}
```

### Tokens
- **Espaçamento:** `--space-1` a `--space-24` (4px base)
- **Raio:** `--radius-sm` a `--radius-xl`
- **Sombras:** `--shadow-xs` a `--shadow-xl` + glow
- **Tipografia:** System font stack + JetBrains Mono (mono)
- **Transições:** `--transition-fast/base/slow`

### Componentes
- Buttons (primary, secondary, ghost, danger, accent)
- Cards (elevated, outlined, filled, interactive)
- Badges (success, error, warning, info, pending)
- Progress, Toast, Grid, Form controls

---

## ♿ Acessibilidade

- ✅ **WCAG 2.1 AA** — contraste, foco visível, semântica
- ✅ **Navegação por teclado** — todos os testes operáveis via teclado
- ✅ **ARIA labels** — botões, status, live regions
- ✅ **Reduced motion** — respeita `prefers-reduced-motion`
- ✅ **Focus visible** — outline personalizado em todos os interativos
- ✅ **Screen readers** — textos alternativos, status live

---

## 📱 Responsivo

| Breakpoint | Comportamento |
|------------|---------------|
| **≥1024px** | Layout completo, grid 3 cols, nav horizontal |
| **768-1023px** | Nav → drawer lateral, grid 2 cols, hero compacto |
| **≤767px** | Hero stack, sections compactas, menu hambúrguer, grid 1 col |
| **≤480px** | Padding reduzido, toast full-width, wifi 1 col |

---

## 🔧 APIs Utilizadas

| API | Uso | Fallback |
|-----|-----|----------|
| `navigator.mediaDevices.getUserMedia` | Câmera + Microfone | Mensagem amigável |
| `MediaRecorder` | Gravação de áudio | N/A |
| `Web Audio API` | Tom de teste + visualizer | `AudioContext` fallback |
| `navigator.bluetooth` | Scan BLE | Verificação de disponibilidade |
| `fetch` (no-cors) | Latência rede | Timeout 8s |
| `localStorage` | Tema + preferências | Memória volátil |
| `Performance API` | Latência precisa | `Date.now()` fallback |

---

## 📦 Deploy

### GitHub Pages (Automático)
```yaml
# .github/workflows/deploy-pages.yml
# Trigger: push to main/master
# Executa: actions/deploy-pages
# URL: https://bylcdev0.github.io/InfraTester/
```

### Outros Hosts (Netlify, Vercel, Cloudflare Pages)
```bash
# Build command: (nenhum)
# Output directory: . (root)
# SPA fallback: index.html
```

---

## 🤝 Contribuindo

```bash
# 1. Fork
# 2. Branch: git checkout -b feat/minha-feature
# 3. Commit: git commit -m "feat: descrição"
# 4. Push: git push origin feat/minha-feature
# 5. Pull Request
```

### Padrões
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/)
- **Code style:** ESLint + Prettier (config no repo)
- **Commits atômicos** — uma feature/fix por PR

---

## 📄 Licença

**MIT License** — veja [LICENSE](LICENSE) para detalhes.

```
Copyright (c) 2024 bylcdev0

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 🙏 Créditos

- **Layout do teclado** inspirado no [Ratatype Keyboard Test](https://www.ratatype.com.br/keyboard-test/)
- **Ícones** — SVG inline, sem dependências externas
- **Fontes** — System UI + JetBrains Mono (via CSS)
- **Inspiração visual** — Design systems modernos (Linear, Vercel, GitHub)

---

## 📞 Contato

- **GitHub:** [@bylcdev0](https://github.com/bylcdev0)
- **Issues:** [GitHub Issues](https://github.com/bylcdev0/InfraTester/issues)

---

<div align="center">

**Feito com ☕ para a comunidade tech brasileira**

*Se este projeto te ajudou, deixe uma ⭐ no repositório!*

</div>