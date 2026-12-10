# Criando Jogo da Velha com HTML, CSS e Javascript
Projeto de um Jogo da Velha inspirado no código fornecido pelo usuário 'ruschoni02'.
Link do projeto original: https://github.com/ruschoni02/jogo-da-velha

# Como o Projeto Foi Feito
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

A proposta foi refazer e estruturar o jogo com uma base limpa, separando marcação, estilo e lógica de estado em vez de misturar tudo em eventos soltos ou estilos inline.

### Estrutura e Arquitetura
* **Interface e marcação (`index.html`):** estrutura em HTML5 com codificação `UTF-8`, container da grade (`#tabuleiro`), indicadores de turno (`#jogador-selecionado`) e resultado (`#vencedor-selecionado`), além do botão com `reiniciar.png`.
* **Estilo visual (`style.css`):** grade `3x3` alinhada em CSS Grid sobre fundo escuro (`#1b1c1d`), com quadrados brancos (`#ffffff`) antes do clique, transição para superfície escura (`#1f2328`) quando selecionados e destaque em verde (`#19e05c`) na sequência vencedora.
* **Estado e regras (`jogo.js`):** o tabuleiro é controlado por um array de 9 posições (`estadoTabuleiro`), alternando os turnos entre `❌` e `⭕`, bloqueando casas já ocupadas ou jogadas após o fim da partida, verificando linhas, colunas e diagonais vencedoras, detectando empates e resetando tudo no botão de reiniciar.

### Principais Ajustes e Correções
* Correção da codificação `UTF-8` para evitar símbolos e textos corrompidos.
* Unificação da criação do tabuleiro e do tratamento de cliques no `jogo.js`, removendo listeners duplicados e erros de referência no evento de clique.
* Uso de classes CSS (`.quadrado-escolhido` e `.quadrado-vencedor`) para sincronizar o visual com o estado atual do jogo.

---

## 🤝 Conecte-se Comigo

<p align="center">
  <img src="https://github.com/HigorCamposGit.png" width="100px" style="border-radius: 50%;" alt="Foto de Higor de Campos" /><br />
  <b>Projeto atualizado por:</b> <a href="https://github.com/HigorCamposGit">Higor de Campos</a>
</p>

---
