## 📋 Descrição

<!-- Descreva claramente o que este PR faz -->

## 🎯 Tipo de Mudança

- [ ] 🐛 Bug fix (correção que resolve um issue)
- [ ] ✨ Nova feature (funcionalidade nova)
- [ ] 💥 Breaking change (mudança que quebra compatibilidade)
- [ ] 📝 Documentação
- [ ] 🎨 Style/UI (CSS, design, acessibilidade)
- [ ] ♻️ Refactor (refatoração sem mudança de comportamento)
- [ ] ⚡ Performance
- [ ] 🧪 Testes
- [ ] 🔧 Chore/CI/CD

## 🔗 Issues Relacionados

Closes #<!-- número do issue -->
Fixes #<!-- número do issue -->
Relates to #<!-- número do issue -->

## 🧪 Como Testar

<!-- Passos para validar a mudança -->

```bash
# 1. Clone e inicie servidor local
git checkout <branch-name>
python -m http.server 8000
# ou
npx serve .
```

1. Acesse `http://localhost:8000`
2. Vá na seção **[Seção afetada]**
3. Execute: **[passos específicos]**
4. Verifique: **[resultado esperado]**

## 📱 Checklist de Validação

### Funcionalidade
- [ ] Funciona no Chrome (latest)
- [ ] Funciona no Firefox (latest)
- [ ] Funciona no Safari (se macOS/iOS)
- [ ] Funciona no Edge

### Responsividade
- [ ] Desktop (≥1024px)
- [ ] Tablet (768-1023px)
- [ ] Mobile (≤767px)

### Acessibilidade
- [ ] Navegação por teclado (Tab, Enter, Esc)
- [ ] Screen reader (NVDA/VoiceOver) - se aplicável
- [ ] Contraste WCAG AA
- [ ] `prefers-reduced-motion` respeitado

### Temas
- [ ] Tema claro
- [ ] Tema escuro

### Console
- [ ] Zero erros no console (F12)
- [ ] Zero warnings desnecessários

## 📸 Screenshots/Vídeo

<!-- Antes/Depois, GIFs, screenshots de mobile/desktop -->

| Antes | Depois |
|-------|--------|
| ![antes](url) | ![depois](url) |

## ⚠️ Breaking Changes

<!-- Se houver, descreva o que muda e como migrar -->

## 📝 Checklist Final

- [ ] Código segue padrões do projeto (ES6+, CSS tokens, semântico)
- [ ] Commits seguem Conventional Commits (`feat:`, `fix:`, etc.)
- [ ] Branch nomeada corretamente (`feat/`, `fix/`, `docs/`, etc.)
- [ ] Sem `console.log` esquecidos
- [ ] Sem `debugger` ou código comentado
- [ ] Self-review feito (leu seu próprio diff)

---

**Reviewer:** Por favor, verifique os itens acima antes de aprovar.