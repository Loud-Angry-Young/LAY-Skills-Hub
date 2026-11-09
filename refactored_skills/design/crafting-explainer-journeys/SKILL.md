---
name: crafting-explainer-journeys
description: >
  Crafts one-take spatial journey explainer videos and interactive product walkthroughs across an expansive multi-station canvas: establishes an unbreaking camera trajectory tracking a hero carrier element through sequential workflow stations, triggers reactive micro-animations at each milestone, executes a climactic zoom-out revealing the complete systemic architecture, and enforces strict typographic readability. Adapts viewport constraints and typographic floors to the project resolution and orientation. Use this skill when: structuring an explainer video, product walkthrough, system journey, or multi-step portfolio showcase using a continuous spatial canvas. Do NOT use this skill when: authoring low-level GSAP code (use authoring-gsap-timelines) or performing automated render QA (use verifying-video-quality-gates).
---

# Construção de Vídeos Explicativos em Tomada Contínua

> **Atribuição & Proveniência:** Regras adaptadas a partir do módulo `explainer-engaging` do repositório `Barty-Bart/motion-graphics` (Barty-Bart, licença MIT).

Orienta a concepção de vídeos explicativos institucionais e demonstrações de produto que contam uma história coesa através de uma tomada única (*one-take spatial journey*). Em vez de fatiar a narrativa em telas isoladas com cortes secos, distribui o fluxo do produto ou holding em estações espaciais sobre um canvas amplo, unidas pela trajetória contínua da câmera e de um elemento condutor herói.

## Invariantes Estruturais vs. Parâmetros de Projeto
- **Invariantes Estruturais (Obrigatórias):**
  - Trajetória de câmera ininterrupta acompanhando o elemento condutor (*hero carrier*).
  - Ativação reativa das estações apenas na chegada do carrier (evitando telas piscando ou animando todas ao mesmo tempo).
  - Clímax com zoom-out monumental revelando o ecossistema integrado completo.
  - Ausência de sobreposições de contêineres e colapso de contraste.
- **Parâmetros Calibráveis por Projeto:**
  - Resolução e proporção de tela: 16:9 landscape (1920x1080 ou 3840x2160), 9:16 portrait mobile ou formatos ultrawide.
  - Largura máxima de contêineres de interface: definida na especificação do projeto (ex: 1300 px para desktop 1080p da Imperial; escalonado para 4K).
  - Piso tipográfico de legibilidade: calibrado por resolução e dispositivo (ex: piso de 16 px para 1080p, piso maior em telas móveis).

## Input/Output Signature
Input:
- productWorkflowSteps: array # Etapas do processo de negócio (ex: originação, análise, custódia, liquidação)
- heroCarrierElement: string # Metáfora gráfica condutora (ex: cursor de precisão, monograma heráldico, token luminoso)
- spatialCanvasDimensions: object # Dimensões globais do canvas virtual (ex: 5760x3240 sobre viewport 1920x1080)
- projectDisplayBudget: object # Parâmetros do projeto: maxContainerWidth, minFontFloorPx, safePaddingPx
Output:
- spatialStoryboardPlan: object # Coordenadas espaciais (x, y, scale) de cada estação e da trajetória de câmera
- milestoneReactionMap: array # Gatilhos visuais e micro-interações disparadas na passagem do carrier
- zoomOutClimaxSpec: object # Configuração do plano geral final revelando o ecossistema integrado
- readabilityFloorReport: object # Auditoria de tamanhos mínimos de fonte e áreas seguras

## Router and Selection Matrix
| Estrutura de Cena | Padrão Cinematográfico e Direção de Câmera | Grau de Liberdade |
|---|---|---|
| Canvas Espacial Expandido | Posiciona estações de trabalho ao longo de um grid ortogonal ou diagonal amplo | [FLEXÍVEL] Distribuição espacial que respeite a densidade da narrativa |
| Deslocamento do Carrier | O elemento herói viaja continuamente à frente da câmera, ativando painéis | [FRÁGIL] A velocidade do carrier dita o panning da câmera sem solavancos |
| Ativação de Estações | Cada módulo ganha foco, iluminação ou desmascaramento apenas quando o carrier atinge sua zona | [FRÁGIL] Proibido animar todas as estações simultaneamente em loop |
| Clímax de Arquitetura | A câmera executa zoom-out monumental, revelando todo o mapa sistêmico interligado | [FRÁGIL] Exige ajuste de escala para manter o logotipo e textos principais legíveis |
| Legibilidade e Anti-Slop | Mantém proporções rígidas conforme o orçamento de display do projeto | [FRÁGIL] Respeita o piso mínimo tipográfico configurado para a mídia |

## Imperative Execution Workflow
1. Mapear as Estações de Trabalho no Canvas Espacial [FLEXÍVEL]:
   - Defina de 3 a 5 estações conceituais representando as fases da transformação (ex: Diagnóstico, Identidade, Estrutura, Aplicações, Conexão).
   - Disponha as estações em posições relativas que permitam uma trajetória natural de câmera (linear, em 'Z' ou em espiral suave).
2. Traçar a Rota de Câmera e o Carrier Herói [FRÁGIL]:
   - Estabeleça uma curva suave de interpolação de câmera que mantenha o elemento condutor no terço visual de interesse.
   - Sincronize a rotação e a escala da câmera para que a aproximação em cada estação revele detalhes táteis do produto (interfaces reais, dados e cartões institucionais).
3. Configurar Reações Reativas nos Pontos de Parada [FRÁGIL]:
   - Ao alcançar uma estação, desacelere suavemente o avanço da câmera.
   - O elemento carrier dispara uma transformação interna palpável na interface: um seletor é alternado, dados são confirmados ou um painel se abre organicamente a partir de sua haste.
4. Orquestrar o Zoom-Out Revelador Final [FRÁGIL]:
   - No desfecho narrativo, desacelere o carrier no centro da composição e recue a câmera em zoom-out fluido.
   - Revele as linhas de conexão entre todas as estações percorridas, culminando na assinatura institucional ou monograma da marca.
5. Auditar Hierarquia e Margens de Segurança [FRÁGIL]:
   - Certifique-se de que nenhum elemento secundário encubra o cabeçalho de capítulos ou a legenda descritiva inferior.
   - Verifique que o enquadramento de cada estação mantenha o respiro perimetral mínimo configurado em `projectDisplayBudget` (default: 48 px).

## Execution Checklist
- [ ] Estações posicionadas no canvas amplo com coordenadas claras
- [ ] Trajetória contínua de câmera sem cortes secos intermediários
- [ ] Carrier herói com função condutora clara e ativação reativa das telas
- [ ] Zoom-out final orquestrado com conexão entre todos os módulos
- [ ] Textos e cartões institucionais respeitando o piso tipográfico do projeto
- [ ] Ausência de sobreposições de cards ou conflitos de hierarquia visual

## On Failure
- **Gatilho de Erro**: Câmera tremendo (*camera jitter*), estações colidindo no espaço ou clímax final ilegível.
- **Ação Imediata**: Fixar coordenadas ortogonais discretas para cada estação e simplificar a curva de interpolação da câmera.
- **Rollback**: Reverter a trajetória de câmera para um deslocamento linear simples em um único eixo antes de adicionar variações de escala.
- **Fallback**: Converter a jornada contínua em transições de câmera por push-in e push-out axiais com cortes em movimento.
- **Logs**: Registrar coordenadas de colisão, taxas de aceleração angular e discrepâncias de escala do viewport.
