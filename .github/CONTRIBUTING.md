# Guia de Contribuição

Obrigado por considerar contribuir com o **InfraTester**! 🎉

## 🚀 Como Contribuir

### 1. Tipos de Contribuição
- 🐛 **Bug fixes** — Correções de funcionamento
- ✨ **Novas features** — Testes adicionais, melhorias de UX
- 📝 **Documentação** — README, comentários, guias
- 🎨 **Design** — CSS, acessibilidade, responsivo
- ♿ **Acessibilidade** — WCAG, ARIA, navegação por teclado

### 2. Fluxo de Trabalho

```bash
# 1. Fork o repositório
# 2. Clone seu fork
git clone https://github.com/SEU_USUARIO/InfraTester.git
cd InfraTester

# 3. Crie uma branch descritiva
git checkout -b feat/nova-funcionalidade
# ou
git checkout -b fix/corrigir-bug-teclado
# ou
git checkout -b docs/atualizar-readme

# 4. Faça suas alterações
# 5. Commit seguindo Conventional Commits
git commit -m "feat: adiciona teste de latência de tecla"
# ou
git commit -m "fix: corrige detecção de backtick no teclado"
# ou
git commit -m "docs: atualiza instruções de deploy"

# 6. Push e abra Pull Request
git push origin feat/nova-funcionalidade
```

### 3. Padrões de Código

#### JavaScript
- **ES6+** — arrow functions, const/let, template literals
- **IIFE pattern** — módulos isolados (`window.NomeModulo = (() => {...})()`)
- **Strict mode** — `'use strict';` no topo
- **Nomes descritivos** — `handleKeyDown`, `updateProgress`, `setKeyTested`
- **Comentários** — para lógica complexa, APIs nativas

#### CSS
- **Custom Properties** — use tokens (`--color-primary`, `--space-4`)
- **Mobile-first** — media queries `min-width`
- **BEM-like** — `.component__element--modifier`
- **Sem !important** — exceto estados (`.key-tested`, `.key-pressed`)
- **Organização:** Reset → Tokens → Base → Components → Utilities → Overrides

#### HTML
- **Semântico** — `<section>`, `<article>`, `<header>`, `<footer>`
- **ARIA** — `aria-label`, `aria-expanded`, `role`, `aria-live`
- **Acessível** — `alt`, `title`, `lang`, `tabindex`

### 4. Commits (Conventional Commits)

```
<tipo>(<escopo>): <descrição curta>

[corpo opcional]

[rodapé opcional]
```

| Tipo | Uso |
|------|-----|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (CSS, espaçamento) |
| `refactor` | Refatoração sem mudança de comportamento |
| `perf` | Performance |
| `test` | Testes |
| `chore` | Manutenção, configs, deps |
| `ci` | CI/CD |

**Exemplos:**
```
feat(keyboard): adiciona detecção de latência por tecla
fix(audio): corrige visualizer não atualizando no Firefox
docs(readme): adiciona instruções de deploy no Vercel
style(css): ajusta espaçamento do header no mobile
refactor(js): extrai createKeyEl para função utilitária
```

### 5. Pull Request Checklist

- [ ] **Descrição clara** — O que muda e por quê
- [ ] **Testado localmente** — `python -m http.server 8000` ou `npx serve`
- [ ] **Sem erros de console** — Abra DevTools, verifique
- [ ] **Responsivo testado** — Chrome DevTools device toolbar
- [ ] **Acessibilidade** — Tab navigation, screen reader (NVDA/VoiceOver)
- [ ] **Tema claro/escuro** — Verifique ambos
- [ ] **Commits atômicos** — Um assunto por commit
- [ ] **Sem warnings ESLint/Stylelint** — Se configurado

### 6. Reportando Bugs

Use o template de **Bug Report** no GitHub Issues:

```markdown
**Descrição:** Breve resumo do problema
**Passos para reproduzir:**
1. Acesse...
2. Clique em...
3. Observe...

**Comportamento esperado:** O que deveria acontecer
**Comportamento real:** O que acontece
**Ambiente:**
- OS: [Windows 11 / macOS 14 / Ubuntu 22.04]
- Browser: [Chrome 120 / Firefox 121 / Safari 17]
- Device: [Desktop / Mobile / Tablet]
**Screenshots/Vídeo:** Se aplicável
**Logs do console:** Se houver erros
```

### 7. Sugerindo Features

Use o template de **Feature Request**:

```markdown
**Problema:** Qual dor resolve?
**Solução proposta:** Como funcionaria?
**Alternativas consideradas:** Outras abordagens
**Contexto adicional:** Mockups, referências, links
```

---

## 🏷️ Labels do Repositório

| Label | Cor | Uso |
|-------|-----|-----|
| `bug` | 🔴 `#d73a4a` | Comportamento incorreto |
| `enhancement` | 🔵 `#a2eeef` | Melhoria/feature |
| `documentation` | 🟣 `#d4c5f9` | Docs |
| `good first issue` | 🟢 `#7057ff` | Iniciantes |
| `help wanted` | 🟡 `#ffcc00` | Precisa ajuda |
| `accessibility` | 🟠 `#fbca04` | A11y |
| `design` | 💜 `#b60205` | UI/UX |
| `security` | ⚫ `#000000` | Segurança |
| `dependencies` | 🔵 `#0366d6` | Deps |

---

## 📞 Dúvidas?

- Abra uma **Discussion** no GitHub
- Marque `@bylcdev0` no PR/Issue
- Seja respeitoso e construtivo

---

**Obrigado por contribuir!** 💚

*InfraTester é um projeto da comunidade, para a comunidade.*