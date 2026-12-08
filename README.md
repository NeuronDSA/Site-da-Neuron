# Site da Neuron: Data Science & Artificial Intelligence

Site da **Neuron**, entidade estudantil de Data Science & Artificial Intelligence da FEA-RP, Universidade de São Paulo, Ribeirão Preto.

- **Site no ar:** https://neurondsa.github.io/
- **Repositório:** https://github.com/NeuronDSA/neurondsa.github.io (organização da Neuron no GitHub)
- **Instagram:** [@neurondsai](https://www.instagram.com/neurondsai/)

O site é feito só com HTML, CSS e um pouco de JavaScript. **Não precisa instalar nada, nem usar programação avançada, nem qualquer ferramenta de IA** para editar: dá pra fazer tudo pelo navegador, aqui no GitHub.

---

## Estrutura dos arquivos

| Arquivo | O que tem | Quando mexer |
|---|---|---|
| `index.html` | **Todo o texto do site**: sobre, história, eventos, posts, contatos | Quase sempre é aqui |
| `css/style.css` | Cores, fontes, tamanhos e espaçamentos | Mudar o visual |
| `js/main.js` | Animações: bolinha na logo, rede no fundo da abertura, frases que trocam, efeitos ao rolar, menu do celular | Raramente |
| `assets/logo.svg` | Logo da Neuron em vetor (também é o ícone da aba) | Trocar a logo |
| `COMO-EDITAR.md` | Receitas passo a passo (adicionar evento, post, etc.) | Leia antes de editar |
| `.nojekyll` | Arquivo técnico do GitHub Pages | Não apague |

---

## Como editar (pelo navegador, sem instalar nada)

1. Abra o arquivo que quer mudar (normalmente `index.html`).
2. Clique no **ícone de lápis** (✏️ "Edit this file") no canto superior direito.
3. Use **Ctrl+F** para achar o trecho. Cada parte do site tem um comentário `SEÇÃO: ...` (ex.: `SEÇÃO: EVENTOS`).
4. Troque o texto, tomando cuidado para **não apagar os sinais `<` e `>`** das tags.
5. Clique em **Commit changes...**, escreva uma frase curta dizendo o que mudou (ex.: "Adiciona evento de março") e confirme.
6. Em 1 a 2 minutos o site no ar é atualizado sozinho.

> Errou alguma coisa? Nada se perde. Na aba **History** de cada arquivo dá pra ver e restaurar qualquer versão anterior. Veja "Desfazer uma mudança" em `COMO-EDITAR.md`.

Receitas prontas (adicionar evento, post, área, trocar cores, etc.) estão em **[COMO-EDITAR.md](COMO-EDITAR.md)**.

### Ver as mudanças antes de publicar (opcional)

Baixe o projeto (botão verde **Code → Download ZIP**), descompacte e abra o `index.html` com dois cliques. Ele abre no navegador do seu computador. Edite os arquivos com qualquer editor de texto (o [VS Code](https://code.visualstudio.com/) é gratuito e ajuda bastante) e atualize a página para ver o resultado.

---

## Como o site vai pro ar (GitHub Pages)

O site é publicado de graça pelo **GitHub Pages**, direto da branch `main`. Toda mudança salva na `main` atualiza o site sozinha.

Se um dia precisar configurar de novo:

1. Vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
4. O endereço aparece no topo dessa página depois de 1 a 2 minutos.

O GitHub Pages grátis só funciona em repositórios **públicos**.

**Domínio próprio** (ex.: `neuron.com.br`): em **Settings → Pages → Custom domain**, digite o domínio e siga as instruções do GitHub para configurar o DNS no site onde o domínio foi comprado.

---

## Adicionar pessoas para editar (colaboradores)

1. Vá em **Settings → Collaborators** (no menu da esquerda: "Collaborators and teams" ou "Collaborators").
2. Clique em **Add people**.
3. Digite o usuário do GitHub ou o e-mail da pessoa e confirme.
4. A pessoa recebe um convite por e-mail e precisa **aceitar** para conseguir editar.

Só quem é **dono** do repositório (ou administrador, numa organização) pode adicionar colaboradores. Para tirar alguém, use o mesmo menu e clique em **Remove**.

---

## Passar o projeto adiante (importante para a continuidade)

O repositório fica na organização **NeuronDSA** do GitHub, e não na conta de uma pessoa. Assim o site continua da Neuron quando a diretoria muda.

Para a passagem de gestão:

1. Quem é **Owner** da organização entra em https://github.com/orgs/NeuronDSA/people e convida os novos membros da diretoria.
2. Deixe sempre **pelo menos duas pessoas como Owner**, para a entidade nunca perder o acesso.
3. Antes de sair, remova a si mesmo ou mude seu papel para **Member**.

O site é publicado pelo GitHub Pages (**Settings → Pages**, branch `main`, pasta `/ (root)`). O repositório se chama `neurondsa.github.io` justamente para o site ficar em https://neurondsa.github.io/. **Não renomeie**, senão o endereço muda.

Histórico: o site começou no repositório pessoal `Caroliny5/neuron-site` e foi trazido para cá com todo o histórico de alterações.

---

## Créditos

Logo e conteúdo: Neuron DS&AI. Fontes: [Questrial](https://fonts.google.com/specimen/Questrial) e [Inter](https://fonts.google.com/specimen/Inter), do Google Fonts.
