---
name: designing-cinematic-audio
description: >
  Designs cinematic soundscapes, rhythmic audio cue maps, and tactile SFX placement for video productions and interactive interfaces: aligns audio cues precisely to music beat grids and transient peaks, assigns single authentic acoustic textures per key visual impact (curated from high-fidelity libraries such as LAY Dark Luxury Sound Library), adheres to project-configurable loudness standards (web, institutional, or broadcast) with true peak control, zero DC offset, micro-fades, and mandates human perceptual listening reviews. Use this skill when: planning, placing, or refining sound effects, building audio cue sheets, mixing voice/music/SFX, or auditing audiovisual synchronization. Do NOT use this skill when: executing automated loudness analysis scripts (use verifying-video-quality-gates) or designing visual layouts (use directing-cinematic-motion).
---

# Design de Áudio Cinematográfico e Sincronização Rítmica

> **Atribuição & Proveniência:** Regras adaptadas a partir do módulo `sound-effects` do repositório `Barty-Bart/motion-graphics` (Barty-Bart, licença MIT) integradas à diretriz Dark Luxury / Firmeza de Cofre da Sound Library v2.0 (ADR-021).

Governa a concepção, curadoria e alinhamento de efeitos sonoros (SFX) e camadas acústicas para produções de vídeo e interfaces digitais. Enforça a contenção estética, alinhamento rítmico estrito à grade musical e o princípio inegociável de que **medições algorítmicas não substituem a audição humana crítica**.

## Invariantes Acústicas vs. Metas Configuráveis do Projeto
- **Invariantes Acústicas de Engenharia (Obrigatórias):**
  - Alinhamento de eventos na grade rítmica musical (transientes e bumbos).
  - Contenção: exatamente 1 textura fiduciária realista por evento-chave, proibindo empilhamento ruidoso.
  - Micro-fades de 2 a 5 ms nas extremidades de cada amostra em zero-crossing para anular estalos (*clicks/pops*) e DC offset.
  - Headroom mandatório de True Peak para evitar inter-sample peaks e distorção em conversores D/A.
  - **Revisão Humana:** Proibido declarar mixagem aprovada sem audição humana em fones estéreo e alto-falantes de laptop.
- **Metas Configuráveis por Projeto (Variáveis):**
  - **Loudness Integrado Alvo (`targetLoudnessLufs`):**
    - Promoção web / mídias sociais: $-14\text{ a }-16\text{ LUFS}$.
    - Filmes institucionais / Dark Luxury corporativo (ex: Imperial Bank): $-18\text{ a }-20\text{ LUFS}$ (tolerância $\pm 0.5\text{ LUFS}$).
    - Transmissão televisiva / streaming EBU R128: $-23\text{ LUFS}$ (ou $-24\text{ LUFS}$ ITU BS.1770).
  - **Teto Máximo de True Peak (`targetTruePeakDb`):** Configurado entre $\le -1.5\text{ dBTP}$ e $\le -4.0\text{ dBTP}$ conforme a cadeia de distribuição.

## Input/Output Signature
Input:
- videoMotionTimeline: object # Linha do tempo visual com timestamps de impactos, cortes e revelações
- backgroundMusicTrack: string # Caminho do master da trilha sonora para extração de transientes
- availableSfxLibrary: array # Acervo de efeitos sonoros calibrados (ex: 148 WAVs da Sound Library v2.0)
- audioProjectProfile: object # Metas do projeto: targetLoudnessLufs, targetTruePeakDb, dynamicRangeProfile
Output:
- audioCueSheet: array # Lista detalhada de eventos com timestamp exato, asset selecionado, ganho e pan
- mixedAudioTrackSpec: object # Parâmetros de mixagem multicanal com headroom e cadeias de micro-fades
- rhythmGridAlignmentReport: object # Relatório de alinhamento entre transientes visuais e batidas musicais
- humanListeningAuditProtocol: object # Checklist formal de audição humana em fones estéreo e alto-falantes

## Router and Selection Matrix
| Tipo de Evento Audiovisual | Diretriz de Curadoria e Inserção | Grau de Liberdade |
|---|---|---|
| Impacto Maior / Revelação | Exatamente uma textura acústica de peso tátil (grave fiduciário, impacto sutil de cofre) no quadro do impacto | [FRÁGIL] Proibido empilhar múltiplos impactos ruidosos concorrentes |
| Transição e Movimento Rápido | Whoosh discreto ou varredura textural suave que inicia 2 a 4 frames antes do corte e resolve no seam | [FRÁGIL] O som deve antecipar o corte e assentar no primeiro frame da nova cena |
| Interações de Micro-UI | Blip mecânico, clique seco de relógio ou estalo sutil de alta fidelidade | [FLEXÍVEL] Volume relativo mantido entre -18 dB e -24 dB abaixo do diálogo/tema |
| Silêncio Intencional | Pausa total de SFX por 0,5 a 1,2 segundos para destacar a entrada da assinatura ou clímax | [FRÁGIL] O silêncio precede o impacto final para gerar tensão e autoridade |
| Validação de Saída | Picos verdadeiros e loudness contidos estritamente nas metas do projeto; micro-fades de 2–5 ms | [FRÁGIL] Impede estalos de DC offset e distorção em conversores D/A |

## Imperative Execution Workflow
1. Mapear a Grade Rítmica e Transientes Musicais [FRÁGIL]:
   - Analise os transientes da trilha musical de fundo (identificando os tempos fortes, bumbos e caixas).
   - Ajuste os cortes de cena para coincidirem com a batida musical ou com um contra-tempo intencional.
2. Construir a Lista de Cues Sonoros com Contenção [FLEXÍVEL]:
   - Selecione os instantes visuais de relevância primária (máximo de 1 cue sonoro por ação principal).
   - Elimine "beeps" eletrônicos genéricos ou sons infantis de desenho animado; priorize texturas nobres (madeira densa, metais acetinados, papel pesado, ar comprimido).
3. Ajustar Headroom e Envelopes de Ganho [FRÁGIL]:
   - Garanta que cada arquivo de áudio possua micro-fade in/out de 2 a 5 ms nos pontos de corte em zero-crossing para anular qualquer clique ou pop acústico.
   - Posicione o ganho relativo de modo que a faixa completa alcance a meta `targetLoudnessLufs` do projeto com True Peak dentro de `targetTruePeakDb`.
4. Harmonizar Máscaras e Espaçamento entre Sons [FRÁGIL]:
   - Se dois eventos visuais ocorrerem com intervalo inferior a 0,25 segundos, descarte o som do segundo evento para evitar colapso de clareza auditiva (*masking effect*).
5. Executar o Protocolo Mandatório de Audição Humana [FRÁGIL]:
   - Uma mixagem não pode ser declarada aprovada com base em relatórios puramente matemáticos.
   - Conduza audição em fones de ouvido estéreo (para espacialidade e ruídos de cauda) e em alto-falantes de laptop (para clareza de médios e audibilidade real).
   - Registre as observações no documento de checkpoint da rodada.

## Execution Checklist
- [ ] Transientes da trilha mapeados e sincronizados com os cortes visuais
- [ ] Exatamente um efeito fiduciário por evento de destaque (sem excessos)
- [ ] Sons de baixa relevância descartados em intervalos menores que 0,25 s
- [ ] Micro-fades de 2 a 5 ms aplicados nas extremidades de cada amostra
- [ ] Picos verdadeiros contidos rigorosamente abaixo do teto `targetTruePeakDb` do projeto
- [ ] Loudness integrado calibrado para a meta acústica configurada (`targetLoudnessLufs`)
- [ ] Protocolo de audição humana realizado em fones e alto-falantes

## On Failure
- **Gatilho de Erro**: Áudio soando cacofônico, estalos nos cortes, efeitos mascarados ou cansaço auditivo.
- **Ação Imediata**: Reduzir em 50% o número de cues sonoros ativos e revisar os ganhos individuais.
- **Rollback**: Restaurar a faixa apenas com a trilha musical de fundo antes de reintroduzir os efeitos essenciais um a um.
- **Fallback**: Manter apenas o efeito da assinatura de abertura e do fechamento institucional.
- **Logs**: Registrar timestamps dos cues que colidiram, valores de True Peak excedidos e notas da audição humana.
