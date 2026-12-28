# Around The U.S.

Página web com perfil de usuário e galeria de cartões de fotos, desenvolvida durante o bootcamp de desenvolvimento web da TripleTen.

🔗 **Demonstração ao vivo:** [Veja o projeto no GitHub Pages](https://silvia-guimaraes.github.io/web_project_around_pt/)

![Captura de tela do projeto](./images/screenshot.png)

## Funcionalidades

- Pop-up "Editar perfil": abre e fecha pelos botões, vem preenchido com os dados atuais e atualiza o nome e a descrição ao salvar
- Seis cartões iniciais gerados com JavaScript a partir de um elemento `<template>` e de um array de dados
- Pop-up "Novo local": cria um cartão com título e link de imagem, que aparece no início da galeria
- Botão de curtir: o coração muda de aparência a cada clique
- Botão de excluir: remove o cartão da página
- Imagem ampliada: ao clicar na foto de um cartão, abre um pop-up com a imagem maior e a legenda
- Valores padrão ("Lugar sem nome" e uma imagem genérica) para cartões com dados incompletos

## Tecnologias utilizadas

- HTML5
- CSS3 (organização em blocos, metodologia BEM)
- JavaScript (manipulação do DOM e eventos)

## Observação

As alterações feitas na página (perfil, cartões novos, curtidas e exclusões) não são salvas ao recarregar. Isso será implementado nas próximas etapas, com a conexão a um servidor.