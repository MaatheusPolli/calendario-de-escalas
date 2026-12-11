# Calendário de escalas

Monte um calendário mensal de ciclos 12x36, 6x1 ou 5x2. Abra `dist/index.html` no navegador, escolha a escala, informe o primeiro dia de trabalho e selecione o mês.

O cálculo usa ciclos de dias corridos a partir da data informada. Ele não considera trocas de turno, feriados, horários ou regras específicas do contrato. A escala não é salva.

Página estática em HTML, CSS e JavaScript, sem dependências. O planejamento local fica em `docs/`, pasta ignorada pelo Git. Integrações e persistência estão pendentes.

Execute `node --test tests/*.test.js` para verificar os ciclos de trabalho e folga.
