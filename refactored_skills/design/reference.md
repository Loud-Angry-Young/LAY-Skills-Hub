# Referência Arquitetural do Domínio: DESIGN

## Table of Contents
1. [Visão Geral do Domínio](#visão-geral-do-domínio)
2. [Catálogo de Habilidades e Responsabilidades](#catálogo-de-habilidades-e-responsabilidades)
3. [Padrões de Integração e Roteamento](#padrões-de-integração-e-roteamento)
4. [Diretrizes de Qualidade e Segurança](#diretrizes-de-qualidade-e-segurança)

## Visão Geral do Domínio
O domínio `design` reúne um conjunto de habilidades altamente especializadas e desacopladas, projetadas segundo os padrões estritos de Agent Skills da Anthropic.
Finalidade: Design Visual, Brandkits e Mockups.

## Catálogo de Habilidades e Responsabilidades
| [generating-brandkit-identities](./generating-brandkit-identities/SKILL.md) | Generates premium brand-kit image boards for brand guidelines, logo systems, identity decks and visual-world presentations, with intentional logo concepting, sparse typography, symbolic meaning and art-directed imagery | `[./generating-brandkit-identities/SKILL.md](./generating-brandkit-identities/SKILL.md)` |
| [consulting-design-references](./consulting-design-references/SKILL.md) | Selects a product-specific visual direction from the awesome-design-md collection and compares design systems before an interface is implemented, consulting source designs selectively while preserving the project's brand | `[./consulting-design-references/SKILL.md](./consulting-design-references/SKILL.md)` |
| [generating-mobile-ui-mockups](./generating-mobile-ui-mockups/SKILL.md) | Generates premium, app-native mobile screen concepts and flows for iOS, Android and cross-platform products, shown inside a phone mockup with clean hierarchy, readable text and consistent multi-screen styling | `[./generating-mobile-ui-mockups/SKILL.md](./generating-mobile-ui-mockups/SKILL.md)` |
| [generating-web-ui-references](./generating-web-ui-references/SKILL.md) | Generates premium, conversion-aware website design reference images, producing one separate horizontal image per page section with varied composition, CTAs and hero scales under one consistent palette so developers can recreate the page | `[./generating-web-ui-references/SKILL.md](./generating-web-ui-references/SKILL.md)` |
| [bridging-antigravity-cli](./bridging-antigravity-cli/SKILL.md) | Integra o Google Antigravity CLI (`agy`, OAuth da conta Google AI Pro) ao Claude Code como motor multimodal (imagem Nano Banana, vídeo Omni Flash e Veo 3.1) e como auditor adversário somente leitura de diffs, com o Claude como único escritor de código | `[./bridging-antigravity-cli/SKILL.md](./bridging-antigravity-cli/SKILL.md)` |
| [crafting-explainer-journeys](./crafting-explainer-journeys/SKILL.md) | Crafts one-take spatial journey explainer videos and interactive product walkthroughs across an expansive multi-station canvas: establishes an unbreaking camera trajectory tracking a hero carrier element through sequential workflow stations, triggers reactive micro-animations at each milestone, executes a climactic zoom-out revealing the complete systemic architecture, and enforces strict typographic readability | `[./crafting-explainer-journeys/SKILL.md](./crafting-explainer-journeys/SKILL.md)` |
| [designing-cinematic-audio](./designing-cinematic-audio/SKILL.md) | Designs cinematic soundscapes, rhythmic audio cue maps, and tactile SFX placement for video productions and interactive interfaces: aligns audio cues precisely to music beat grids and transient peaks, assigns single authentic acoustic textures per key visual impact (curated from high-fidelity libraries such as LAY Dark Luxury Sound Library), adheres to target standards (-16 LUFS integrated, true peaks below -4 dBTP, zero DC offset, micro-fades), and mandates human perceptual listening reviews | `[./designing-cinematic-audio/SKILL.md](./designing-cinematic-audio/SKILL.md)` |
| [directing-cinematic-motion](./directing-cinematic-motion/SKILL.md) | Directs cinematic motion, scene transitions, and visual continuity for video compositions and animated brand interfaces: enforces continuous motion vectors (cut-the-curve), carrier elements across scene seams, physics-based acceleration on exits with sharp deceleration landings (4-8 frames), arrival via vector unmasking or slight oversize instead of raw opacity fades, and bans unmotivated crossfades or idle floating loops while supporting reduced-motion | `[./directing-cinematic-motion/SKILL.md](./directing-cinematic-motion/SKILL.md)` |

## Padrões de Integração e Roteamento
- Cada habilidade opera com assinatura estrita de Input/Output.
- O roteador de domínio (`SKILL.md`) atua como camada de orquestração de 1 nível de profundidade.
- Habilidades com rotinas extensas ou especificações técnicas possuem seus próprios arquivos `reference.md` auxiliares.

## Diretrizes de Qualidade e Segurança
- Todas as execuções devem validar pré-condições antes de realizar qualquer alteração estrutural.
- Em caso de falha, acione a seção `## On Failure` com rollback imediato e logs diagnósticos.
