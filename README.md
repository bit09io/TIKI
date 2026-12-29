# Tiki

Um drum kit de bolso feito do zero, sem frameworks e sem dependências. São 9 pads interativos que você pode tocar no teclado, no clique/toque ou escrevendo uma sequência de notas para ele reproduzir automaticamente.

## O que o projeto faz

- **Tocar ao vivo:** pressione as teclas `Q`, `W`, `E`, `A`, `S`, `D`, `Z`, `X` e `C` no teclado ou clique/toque diretamente nos pads.
- **Compositor de sequências:** digite uma combinação no campo de texto (ex.: `q w e s` ou `qwes`) e aperte **Tocar**. O sequenciador interpreta cada tecla válida, toca em intervalo fixo (`220ms`) e anima o pad correspondente.
- **Monitor de status em tempo real:** a lateral direita acompanha o que está acontecendo — pad acionado, sequência em execução ou aviso quando não há teclas válidas.
- **Visual tátil e responsivo:** grid 3×3 que se adapta a telas menores, feedback visual imediato ao pressionar (`is-active`) e respeito à preferência de movimento reduzido (`prefers-reduced-motion`).

## Estrutura de arquivos

```text
tiki/
├── index.html      # Estrutura semântica e elementos <audio>
├── style1.css      # Layout em CSS Grid, tema visual e responsividade
├── script1.js      # Mapeamento de teclas, áudio e sequenciador
└── sounds/
    ├── keyq.mp3
    ├── keyw.mp3
    ├── keye.mp3
    ├── keya.mp3
    ├── keys.mp3
    ├── keyd.mp3
    ├── keyz.mp3
    ├── keyx.mp3
    └── keyc.mp3
