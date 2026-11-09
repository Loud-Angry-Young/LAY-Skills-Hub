---
name: directing-cinematic-motion
description: >
  Directs cinematic motion, scene transitions, and visual continuity for video compositions and animated brand interfaces: enforces continuous motion vectors (cut-the-curve), carrier elements across scene seams, physics-based acceleration on exits with sharp deceleration landings (4-8 frames), arrival via vector unmasking or slight oversize instead of raw opacity fades, and bans unmotivated crossfades or idle floating loops while supporting reduced-motion. Distinguishes strict physical continuity invariants from project-specific aesthetic pacing. Use this skill when: planning or directing scene transitions, motion continuity, animation timing, camera cuts, or choreography in video compositions or high-end UI animations. Do NOT use this skill when: authoring low-level GSAP tween code (use authoring-gsap-timelines) or checking rendered video artifacts (use verifying-video-quality-gates).
---

# Direção de Movimento Cinematográfico e Continuidade

> **Atribuição & Proveniência:** Regras adaptadas a partir da especificação `motion-doctrine` do projeto HyperFrames (HeyGen, licença Apache-2.0) e dos princípios cinéticos de `motionmaxxing` (Tejash Makwana, licença Apache-2.0).

Estabelece as leis de física de movimento, direção de cena e continuidade visual para vídeos renderizados e interfaces de alta precisão. Esta skill orienta decisões estéticas e estruturais sem impor fórmulas universais fechadas, garantindo que animações representem transformações intencionais e não meros slides em movimento.

## Invariantes de Engenharia vs. Diretrizes Estéticas do Projeto
- **Invariantes Universais de Continuidade (Obrigatórias):**
  - Continuidade vetorial (*cut-the-curve*): cenas cortam no ápice do movimento, nunca em repouso estático.
  - Elemento condutor (*carrier element*): todo corte entre cenas possui uma âncora visual que guia a percepção humana através do seam.
  - Física de aceleração/desaceleração: saídas aceleram em direção à borda; entradas desaceleram rapidamente concentrando a maior parte do deslocamento nos primeiros 4–8 frames nominais.
  - Banimento de transições estéreis: proíbe crossfades sem carrier e loops de flutuação ociosa (*idle floating loops*) durante a apresentação de conteúdo.
  - Acessibilidade: suporte mandatório a `prefers-reduced-motion`.
- **Diretrizes Estéticas Flexíveis (Configuradas por Projeto):**
  - Estilo de easing específico (mecânico-brutalista, luxo desacelerado, neo-suíço utilitário) definido pelo briefing e brandbook.
  - Durações nominais de cenas, enquadramentos de câmera e paleta cromática adaptados à identidade visual do cliente.

## Input/Output Signature
Input:
- sceneBeatSheet: array # Lista ordenada de cenas e objetivos narrativos (ex: origem, identidade, atuação, encerramento)
- motionArchetype: string # Archetype cinético do projeto (ex: mechanical-precision, dark-luxury, restrained-monumental)
- targetFrameRate: number # Taxa de quadros nominal do projeto (ex: 24, 25, 30 ou 60 fps)
- enableReducedMotion: boolean # Flag de conformidade com acessibilidade
Output:
- motionDirectionSpec: object # Especificação de vetores de corte, carrier elements e curvas de aceleração
- sceneTransitionMap: array # Mapeamento exato de vetores de saída e entrada entre cada par de cenas
- timingGuideline: object # Curvas de easing nominais, durações e janelas de desaceleração em frames
- continuityAudit: object # Relatório de conformidade contra crossfades, loops ociosos e cortes em repouso

## Router and Selection Matrix
| Padrão de Movimento | Lei Física e Comportamento de Transição | Grau de Liberdade |
|---|---|---|
| Transição entre Cenas (Seam) | Aplica Cut-the-Curve: o corte ocorre no ápice da velocidade de um elemento condutor (*carrier element*) | [FRÁGIL] Proibido usar crossfades dissolvidos ou cortes em repouso |
| Chegada em Quadro (Landing) | Desaceleração aguda: 70% do deslocamento nos primeiros 4–8 frames, com cauda suave até o assentamento | [FRÁGIL] Entrada por desmascaramento vetorial ou oversize, nunca opacidade estática |
| Saída de Quadro (Leaving) | Aceleração contínua: o elemento ganha velocidade em direção à borda sem desacelerar antes do corte | [FRÁGIL] A velocidade final da saída orienta a velocidade inicial da cena seguinte |
| Dinâmica de Telas e Cards | Reação direta: o container nasce da haste ou ponto de ancoragem do elemento âncora | [FLEXÍVEL] Ajusta proporção de deslocamento conforme hierarquia e densidade da interface |
| Acessibilidade Reduzida | Desativa grandes translações de câmera e rotações contínuas, mantendo cross-fade sutil e foco tipográfico | [FRÁGIL] Respeita estritamente `prefers-reduced-motion` |

## Imperative Execution Workflow
1. Mapear Causalidade Narrativa e Elementos Condutores [FLEXÍVEL]:
   - Defina o motivo pelo qual cada cena existe e como a ação da cena atual dispara a próxima.
   - Escolha exatamente um elemento condutor (*carrier element*) por corte para conduzir o olho do espectador através do seam (ex: um traço tipográfico, um monograma que expande ou uma coordenada de câmera).
2. Fixar Vetores de Movimento Contínuo (Cut-the-Curve) [FRÁGIL]:
   - Elimine transições por crossfade preguiçoso ou apagamento gradual.
   - Configure o corte no instante em que o elemento condutor está em deslocamento ativo; a cena seguinte deve iniciar com o mesmo vetor de direção e velocidade residual.
3. Calibrar Curvas Físicas de Entrada e Saída [FRÁGIL]:
   - Saídas: use curvas aceleradas (ex: `power2.in` ou `cubic-bezier(0.4, 0.0, 1, 1)`).
   - Chegadas: use desaceleração rápida (ex: `power4.out` ou `cubic-bezier(0.16, 1, 0.3, 1)`), concentrando a maior parte da viagem física nos primeiros 4 a 8 frames nominais.
   - Proíba loops de flutuação senoidal estéril (*idle sine floating*) em momentos informativos.
4. Harmonizar Desmascaramento e Escala Real dos Assets [FLEXÍVEL]:
   - Em vez de animar opacidade de zero a cem sobre um bloco estático, revele o conteúdo via máscara retangular ou expansão a partir do eixo do elemento âncora.
   - Preserve a fidelidade tipográfica e os respiros perimetrais da marca (mínimo de 48 px de margem em relação a barras e réguas).
5. Validar Acessibilidade e Alternativa Estática [FRÁGIL]:
   - Forneça uma variante simplificada onde transformações espaciais agressivas sejam substituídas por dissoluções limpas e transições de opacidade instantâneas quando `enableReducedMotion` for verdadeiro.

## Execution Checklist
- [ ] Definir a relação de causa e consequência entre cada par de cenas
- [ ] Atribuir o carrier element responsável pela continuidade em cada corte
- [ ] Garantir que cenas terminem e comecem em movimento (cut on motion)
- [ ] Configurar desacelerações de aterrissagem em 4–8 frames com cauda suave
- [ ] Eliminar crossfades sem carrier e loops ociosos desmotivados
- [ ] Aplicar revelação por desmascaramento ou escala vetorial orgânica
- [ ] Validar conformidade de movimento reduzido (reduced-motion)

## On Failure
- **Gatilho de Erro**: Vídeo parecendo apresentação de slides, quebra brusca de direção visual nos cortes, ou elementos surgindo por fade estático.
- **Ação Imediata**: Pausar a composição da linha do tempo e remapear os vetores nos instantes exatos de seam.
- **Rollback**: Reverter a transição para corte seco orientado pelo carrier element antes de tentar interpolações complexas.
- **Fallback**: Manter o elemento condutor em posição fixa no centro do quadro enquanto a cena de fundo substitui seus dados.
- **Logs**: Registrar timestamps dos cortes desalinhados, vetores de velocidade e desvios de aceleração observados.
