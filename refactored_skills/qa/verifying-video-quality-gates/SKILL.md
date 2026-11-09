---
name: verifying-video-quality-gates
description: >
  Executes comprehensive post-render quality assurance gates (G0 to G5) on generated video files (MP4) and seekable animation templates: verifies render existence and duration (G0), viewport geometry and container margins against project budgets (G1), absence of black or frozen frames (G2), project-configurable audio loudness, peak compliance, and cue sync (G3), typographic hierarchy and anti-slop legibility (G4), and compiles frame contact sheets and high-resolution transition captures for human inspection (G5). Use this skill when: auditing, testing, or gating a rendered video file, validating HyperFrames export artifacts, verifying audio mix metrics, or compiling evidence sheets for artistic review. Do NOT use this skill when: testing React web components with Playwright (use automating-browser-tests) or designing sound cues (use designing-cinematic-audio).
---

# Verificação de Gates de Qualidade em Renderização de Vídeo

> **Atribuição & Proveniência:** Regras adaptadas da matriz de qualidade de vídeo G0–G5 do repositório `Tejashmakwana/motionmaxxing` (Tejash Makwana, licença Apache-2.0) e das rotinas de auditoria automatizada de áudio e quadros da LAY® e HyperFrames (HeyGen, licença Apache-2.0).

Executa a esteira pericial de garantia de qualidade (QA) pós-renderização em arquivos de vídeo gerados (MP4) e templates compilados. Enforça uma inspeção multifacetada que combina validação estática de código, medição acústica calibrada por projeto, detecção visual de anomalias por FFmpeg e a salvaguarda mandatória de que **aprovação técnica em gates não substitui nem equivale a aprovação artística ou criativa**.

## Invariantes de QA vs. Parâmetros de Avaliação do Projeto
- **Invariantes Universais de QA (Obrigatórias):**
  - Gate G0: Arquivo de vídeo MP4 íntegro, reproduzível, com duração nominal exata ($\pm 0.05$ s) e taxa de quadros conforme especificação.
  - Gate G2: Detecção estrita de ausência de quadros pretos acidentais (`blackdetect`) e congelamentos não intencionais (`freezedetect`).
  - Gate G5: Geração de evidências visuais (contact sheets a cada 1 s e 2 s, e capturas dos instantes de transição/seam).
  - Salvaguarda Institucional: A aprovação nos gates confirma integridade técnica; a aprovação estética/criativa pertence à Direção Artística e ao Árbitro.
- **Parâmetros de Verificação Configuráveis por Projeto:**
  - Gate G1 (Geometria): Limites de largura de contêiner e margens definidos pelo display budget do projeto (ex: 1300 px em desktop 1080p para a Imperial).
  - Gate G3 (Acústica): Metas de loudness integrado calibradas pela especificação do projeto (ex: -18,4 LUFS para a Imperial v4, -16 LUFS em web promo; tolerância $\pm 0.5$ LUFS) e teto de True Peak (ex: $\le -1.5$ a $-4$ dBTP).
  - Gate G4 (Tipografia): Piso tipográfico de legibilidade definido pelo design system do projeto (ex: 16 px nominal em 1080p; escalonado para 4K ou mobile).

## Input/Output Signature
Input:
- renderedVideoPath: string # Caminho do arquivo de vídeo gerado para auditoria (MP4)
- audioAuditJsonPath: string # Caminho do relatório de áudio gerado pelo renderizador (ex: hyperframes audio --json)
- projectQualitySpec: object # Parâmetros do projeto: nominalDuration, targetFps, targetLufs, maxTruePeakDb, fontFloorPx, maxContainerWidthPx
Output:
- gatesSummaryReport: object # Veredito consolidado dos Gates G0 a G5 (pass/fail e avisos)
- contactSheetPath: string # Caminho da folha de contato de quadros (1s e 2s) gerada para inspeção visual
- audioMixAuditMd: string # Relatório de conformidade acústica (LUFS, True Peak, cues problemáticos)
- defectsLedger: array # Tabela de defeitos encontrados com identificadores rastreáveis (ex: D1..Dn)

## Router and Selection Matrix
| Gate de Qualidade | Escopo de Inspeção Técnica | Critério de Aprovação |
|---|---|---|
| **Gate G0: Render Fiduciário** | Existência física, codec h264/AAC, resolução nominal e duração nominal $\pm 0.05$ s | [FRÁGIL] Arquivo íntegro, reproduzível e sem truncamento |
| **Gate G1: Geometria de Viewport** | Contêineres de tela contidos dentro do orçamento do projeto (ex: $\le 1300$ px); folga de réguas | [FRÁGIL] Zero sobreposição entre elementos e réguas de cabeçalho |
| **Gate G2: Integridade de Quadros** | Varredura de quadros pretos acidentais (`blackdetect`) e quadros congelados não intencionais (`freezedetect`) | [FRÁGIL] Nenhum primeiro quadro vazio (*first_frame_empty*) ou corte congelado |
| **Gate G3: Conformidade de Áudio** | Loudness integrado conforme meta do projeto ($\pm 0.5$ LUFS); True Peak dentro do teto; zero cues mascarados | [FRÁGIL] Relatório de mix acústica sem estalos e sem colisões |
| **Gate G4: Hierarquia Tipográfica** | Piso tipográfico do projeto respeitado (ex: 16 px); contraste WCAG AA; ausência de cartões genéricos IA | [FRÁGIL] Textos legíveis em visualização normal de vídeo |
| **Gate G5: Evidências e Folhas de Contato** | Geração de contact sheet (grade de quadros a cada 1 s e 2 s) e capturas nos instantes de corte | [FRÁGIL] Pacote visual pronto para deliberação da direção artística |

## Imperative Execution Workflow
1. Inspecionar Metadados Físicos do Vídeo (Gate G0) [FRÁGIL]:
   - Execute a leitura de propriedades via `ffprobe`: verifique dimensões exatas, taxa de quadros e duração total.
   - Discrepância de duração superior a 2 quadros nominais reprova o Gate G0.
2. Auditar Geometria de Contêineres e Margens (Gate G1) [FRÁGIL]:
   - Verifique que elementos simulados de navegador web mantenham largura contida no orçamento configurado em `projectQualitySpec.maxContainerWidthPx`.
   - Inspecione a separação vertical entre o cabeçalho superior e os cards de conteúdo (mínimo de 48 px).
3. Varrer Quadros Vazios e Congelamentos Anômalos (Gate G2) [FRÁGIL]:
   - Execute análise de quadros estáticos via FFmpeg:
     `ffmpeg -i <video.mp4> -vf "freezedetect=n=0.003:d=1.5" -f null -`
   - Inspecione se há tela preta inadvertida no frame inicial ou durante transições entre capítulos.
4. Executar Auditoria Acústica Automatizada (Gate G3) [FRÁGIL]:
   - Processe o arquivo de áudio com a ferramenta pericial do projeto (ex: `python scripts/auditar_audio_mix.py`).
   - Verifique que o loudness integrado esteja na meta `projectQualitySpec.targetLufs` ($\pm 0.5$ LUFS) e que nenhum cue esteja mascarado ou encoberto por outro som adjacente em intervalo inferior a 0,25 s.
5. Gerar Folhas de Contato e Pacote de Evidências (Gates G4 e G5) [FRÁGIL]:
   - Gere a folha de contato panorâmica com intervalos regulares:
     `ffmpeg -i <video.mp4> -vf "select='not(mod(n\,25))',scale=320:-1,tile=6x6" -frames:v 1 contact_sheet.jpg`
   - Capture frames em alta resolução nos instantes exatos de seam (corte entre cenas).
6. Registrar Defeitos e Salvaguarda de Governança [FLEXÍVEL]:
   - Atribua um identificador único a cada desvio observado (ex: D1 para tipografia abaixo do piso, D2 para sobreposição).
   - Documente expressamente: **"Aprovação nos Gates G0 a G5 confirma integridade técnica; a aprovação criativa permanece pendente de deliberação da Direção Artística e do Árbitro."**

## Execution Checklist
- [ ] Gate G0: Arquivo MP4 íntegro com resolução e duração nominais confirmadas
- [ ] Gate G1: Geometria de contêineres respeitando margens de segurança e orçamento do projeto
- [ ] Gate G2: Zero quadros pretos acidentais ou congelamentos não intencionais
- [ ] Gate G3: Loudness e True Peak dentro da meta configurada com 0 cues problemáticos
- [ ] Gate G4: Piso tipográfico do projeto respeitado sem textos ilegíveis
- [ ] Gate G5: Folha de contato e capturas de transição geradas e anexadas
- [ ] Salvaguarda registrada: aprovação técnica declarada separadamente da artística

## On Failure
- **Gatilho de Erro**: Falha em qualquer um dos Gates G0 a G5 ou evidência de degradação visual/acústica.
- **Ação Imediata**: Bloquear a promoção do vídeo para rodada executiva ou entrega final.
- **Rollback**: Manter a versão renderizada anterior identificada como proposta válida enquanto a nova versão é reparada.
- **Fallback**: Emitir laudo técnico apontando exatamente quais gates falharam com timestamps dos quadros anômalos.
- **Logs**: Registrar saída completa do FFmpeg, tabela de medição de áudio e lista de defeitos identificados.
