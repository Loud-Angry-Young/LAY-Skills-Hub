---
name: authoring-gsap-timelines
description: >
  Authors robust, high-performance, and deterministic GSAP timelines and tweens for seekable video rendering engines (HyperFrames) and responsive web interfaces: enforces paused deterministic timelines, strict transform and opacity animations (avoiding layout reflows), proper tween sequencing with position parameters and semantic labels, conflict handling with overwrite protection, and clean lifecycle management with gsap.matchMedia for reduced-motion. Use this skill when: writing or refactoring GSAP animation code, building frame-deterministic timelines for video generation, or sequencing multi-step UI choreography. Do NOT use this skill when: designing high-level scene storyboards and motion physics (use directing-cinematic-motion) or styling editorial AIDA landing pages (use engineering-gsap-motion-uis).
---

# Autoria de Linhas do Tempo e Animações GSAP Determinísticas

> **Atribuição & Proveniência:** Regras adaptadas a partir dos módulos oficiais `gsap-core`, `gsap-timeline` e `gsap-performance` do repositório `greensock/gsap-skills` (GreenSock Inc., Standard Docs / licença permissiva MIT).

Ensina a construir animações e linhas do tempo GSAP de alta performance, matematicamente determinísticas e reproduzíveis quadro a quadro para motores de vídeo (HyperFrames) e interfaces web.

## Input/Output Signature
Input:
- animationScopeElement: string # Seletor raiz ou referência de container da animação
- timelineSequenceSpec: object # Especificação de tweens, atrasos, labels e durações
- isSeekableVideoContext: boolean # Se verdadeiro, constrói timeline pausada orientada a frames síncronos
- respectReducedMotion: boolean # Flag de suporte a matchMedia
Output:
- gsapTimelineInstance: object # Instância configurada de gsap.timeline pronta para execução ou seek
- deterministicTimelineCode: string # Código TypeScript/JavaScript limpo e modularizado
- performanceScore: object # Diagnóstico de uso exclusivo de transforms/opacity sem layout thrashing
- lifecycleHandlers: object # Funções de cleanup, kill e reinicialização segura

## Router and Selection Matrix
| Contexto de Execução | Padrão de Configuração GSAP | Grau de Liberdade |
|---|---|---|
| Vídeo Programático / HyperFrames | Cria timeline pausada (`paused: true`) com `autoRemoveChildren: false` para permitir seeks determinísticos por frame | [FRÁGIL] Obrigatório garantir que qualquer tempo $t$ renderize o mesmo quadro |
| Interação em Interface Web | Cria timeline gerenciada por `gsap.context()` ou hook `useGSAP()` com cleanup rigoroso | [FRÁGIL] Deve executar `.revert()` na desmontagem para evitar vazamentos |
| Animação de Alta Performance | Utiliza estritamente transforms (`x`, `y`, `scale`, `rotation`) e `opacity` com `will-change` moderado | [FRÁGIL] Banido animar `top`, `left`, `width`, `height` ou `margin` |
| Sequenciamento Multicamadas | Utiliza rótulos semânticos (`addLabel`) e posições relativas (`"<"`, `"+=0.1"`, `">-0.2"`) | [FLEXÍVEL] Permite ajuste fino de overlap mantendo a coesão rítmica |
| Movimento Reduzido | Utiliza `gsap.matchMedia()` para zerar durações ou substituir movimentos por fades instantâneos | [FRÁGIL] Requisito mandatório de acessibilidade |

## Imperative Execution Workflow
1. Configurar Raiz da Linha do Tempo e Determinismo [FRÁGIL]:
   - Para ambientes de vídeo ou renderização frame a frame, instancie: `const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out", duration: 1 } });`.
   - Evite valores iniciais implícitos que dependam de renderização anterior do DOM; utilize `gsap.set()` ou `fromTo()` com valores explícitos no instante zero.
2. Organizar Sequenciamento com Rótulos Semânticos [FLEXÍVEL]:
   - Defina pontos de ancoragem claros (`tl.addLabel("scene-enter")`, `tl.addLabel("ui-reveal", "+=0.3")`).
   - Conecte tweens dependentes através do parâmetro de posição (ex: `tl.to(".card", { y: 0, autoAlpha: 1 }, "scene-enter+=0.1")`).
3. Aplicar Otimizações de GPU e Proteção contra Conflitos [FRÁGIL]:
   - Aplique propriedades que não acionem recálculo de layout: altere coordenadas via `xPercent`, `yPercent`, `x` e `y`.
   - Adicione proteção contra concorrência: `overwrite: "auto"` em tweens que possam ser disparados repetidamente.
   - Utilize `autoAlpha` em vez de `opacity` pura para alternar `visibility: hidden` e liberar a composição da GPU quando o elemento estiver invisível.
4. Tratar Estados de Entrada e Saída (Prevenção de Glitches) [FRÁGIL]:
   - Em animações com `from()`, defina `immediateRender: false` se o tween estiver posicionado após o início da timeline para evitar flashes prematuros no frame zero.
5. Implementar Ciclo de Vida e Acessibilidade [FRÁGIL]:
   - Encapsule as regras em `gsap.matchMedia()`:
     ```javascript
     const mm = gsap.matchMedia();
     mm.add("(prefers-reduced-motion: reduce)", () => {
       gsap.set(".animated-target", { x: 0, y: 0, autoAlpha: 1 });
     });
     ```

## Execution Checklist
- [ ] Timeline instanciada com configuração determinística (`paused: true` para vídeo)
- [ ] Valores iniciais explícitos no frame zero sem dependência de estado anterior
- [ ] Rótulos semânticos utilizados para ancorar eventos e sequências
- [ ] Animações restritas a propriedades aceleradas por hardware (`x`, `y`, `scale`, `autoAlpha`)
- [ ] Nenhuma propriedade de layout geométrico animada (`top`, `left`, `margin`)
- [ ] Conflitos prevenidos com `overwrite: "auto"` e `immediateRender` controlado
- [ ] Suporte a acessibilidade configurado com `gsap.matchMedia`

## On Failure
- **Gatilho de Erro**: Quadros piscando no seek, elementos fora de posição no frame zero ou travamento de FPS por layout thrashing.
- **Ação Imediata**: Inspecionar os valores iniciais da timeline e converter propriedades de layout em transformações matriciais puras.
- **Rollback**: Limpar a timeline chamando `tl.kill()` e resetar os alvos com `gsap.set()`.
- **Fallback**: Substituir tweens encadeados complexos por posições absolutas discretas ao longo da timeline.
- **Logs**: Registrar IDs dos elementos conflitantes, propriedades CSS afetadas e timestamps de desvio.
