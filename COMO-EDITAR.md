# Como editar o site: receitas passo a passo

Todas as receitas abaixo podem ser feitas pelo navegador: abra o arquivo no GitHub, clique no **lápis (✏️)**, faça a mudança e clique em **Commit changes...**. O site no ar atualiza em 1 a 2 minutos.

**Regra de ouro:** o texto que aparece no site fica *entre* as tags. Por exemplo, em `<h3>Intensivão de Python</h3>`, você troca só `Intensivão de Python` e mantém `<h3>` e `</h3>`.

---

## 1. Adicionar um evento

Arquivo: `index.html` → procure `SEÇÃO: EVENTOS`.

Copie este bloco e cole logo abaixo da linha `<ul class="ev">` (assim o evento novo aparece primeiro):

```html
<li>
  <time datetime="2027-03-15">15 mar</time>
  <div>
    <h3>Nome do evento</h3>
    <p>Descrição curta, local e horário.</p>
  </div>
</li>
```

- `datetime="2027-03-15"` é a data no formato ano-mês-dia (para o Google entender).
- `15 mar` é o que aparece escrito no site.
- Para remover um evento antigo, apague o bloco inteiro, de `<li>` até `</li>`.
- Virou o ano? Troque também o título `<h2>Eventos em 2026</h2>`.

## 2. Adicionar um post na seção Neuron Tips

Arquivo: `index.html` → procure `SEÇÃO: CONTEÚDO`.

Cole logo abaixo da linha `<div class="posts">`:

```html
<a class="post" href="https://www.instagram.com/neurondsai/p/CODIGO-DO-POST/">
  <small>Instagram · mar 2027</small>
  <b>Título do post</b>
</a>
```

Para pegar o link de um post do Instagram: abra o post no navegador do computador e copie o endereço da barra; no celular, toque nos três pontinhos → **Link** (copiar link).

O layout mostra 2 cartões por linha. Funciona bem com 2, 4 ou 6 cartões.

## 3. Mudar textos (sobre, abertura, participe)

Arquivo: `index.html`. Procure `SEÇÃO: SOBRE`, `SEÇÃO: ABERTURA` ou `SEÇÃO: PARTICIPE`.

Cada parágrafo é um `<p> ... </p>`. Para criar um parágrafo novo, copie uma linha `<p>...</p>` inteira e troque o texto.

Caracteres especiais: escreva `&amp;` no lugar de `&` (ex.: `Data Science &amp; AI`). Acentos podem ser digitados normalmente.

## 4. Adicionar ou trocar uma área

Arquivo: `index.html` → procure `class="areas"`. Cada área é uma linha:

```html
<li><span>Área</span>Nome da área</li>
```

## 5. Trocar um contato

Arquivo: `index.html` → procure `SEÇÃO: CONTATO`. Em cada linha, mude o link dentro de `href="..."` e o texto que aparece:

```html
<li><span>LinkedIn</span><a href="https://www.linkedin.com/company/neuron-usp">linkedin.com/company/neuron-usp</a></li>
```

Para e-mail, o link começa com `mailto:` (ex.: `href="mailto:neuron.dsai@gmail.com"`).

## 6. Criar uma seção nova (ex.: Projetos)

Arquivo: `index.html`. Copie uma seção inteira, por exemplo a de **Participe** (de `<section id="participe">` até o `</section>` dela), cole logo depois e troque:

- o `id` (ex.: `id="projetos"`), sem acentos nem espaços;
- o título `<h2>`;
- os parágrafos.

Depois adicione o link no menu, em `SEÇÃO: CABEÇALHO`:

```html
<a href="#projetos">Projetos</a>
```

## 7. Mudar cores

Arquivo: `css/style.css` → logo no início, no bloco `:root`. Cada cor tem dois valores: `light-dark(COR_NO_MODO_CLARO, COR_NO_MODO_ESCURO)`.

| Variável | Onde aparece |
|---|---|
| `--ink` | Texto principal e logo (azul-marinho `#0b1533`) |
| `--acc` | Links, datas, destaques (azul `#1238b8`) |
| `--mute` | Textos secundários |
| `--line` | Linhas e bordas |
| `--bg` | Fundo |

Use códigos de cor no formato `#RRGGBB`. Pra escolher uma cor, pesquise "color picker" no Google.

## 8. Mudar fontes

1. Escolha a fonte em https://fonts.google.com.
2. Em `index.html`, troque o link que começa com `https://fonts.googleapis.com/css2?family=...` pelo link da fonte nova.
3. Em `css/style.css`, troque os nomes `Questrial` e `Inter` pelo nome da fonte nova.

## 9. Adicionar uma imagem

1. No repositório, entre na pasta `assets`, clique em **Add file → Upload files** e envie a imagem (de preferência `.jpg`, `.png` ou `.webp`, com menos de 500 KB e nome sem espaços nem acentos, ex.: `adw-2026.jpg`).
2. No `index.html`, onde quiser a imagem:

```html
<img src="assets/adw-2026.jpg" alt="Descrição da foto para quem não enxerga" style="width:100%;border-radius:12px">
```

## 10. Desfazer uma mudança

1. Abra o arquivo no GitHub e clique em **History** (ícone de relógio).
2. Encontre a versão boa, clique nela e depois em **View file** (ou nos três pontinhos → **View file**).
3. Clique em **Raw**, copie todo o conteúdo, volte ao arquivo atual, clique no lápis, cole tudo por cima e faça o commit.

## 11. Trabalhar em equipe sem atropelar ninguém (opcional)

Para mudanças grandes, ao clicar em **Commit changes...** escolha **Create a new branch for this commit and start a pull request**. Assim outra pessoa revisa antes de a mudança ir pro ar. Depois de aprovado, clique em **Merge pull request**.

## 12. Adicionar um marco na História (linha do tempo)

Arquivo: `index.html` → procure `SEÇÃO: HISTÓRIA`. Os marcos vão do mais antigo para o mais novo; cole o novo **no fim** da lista `<ol class="timeline">`:

```html
<li>
  <time datetime="2027-03">mar 2027</time>
  <div class="marco">
    <h3>Nome do marco</h3>
    <p>O que aconteceu, em uma ou duas frases.</p>
    <img src="assets/foto.jpg" alt="Descrição da imagem" loading="lazy" onerror="this.remove()">
    <a class="fonte" href="LINK">Ver registro</a>
  </div>
</li>
```

- A imagem e o link "Ver registro" são opcionais: apague a linha se não tiver.
- As imagens atuais são os cartazes dos eventos, carregados direto do Sympla e do Luma. Se algum sair do ar, ele some sozinho e o texto continua. Para não depender desses sites, envie a imagem para a pasta `assets` (receita 9) e troque o `src`.

## 13. Mudar as partes animadas

- **Frases que trocam na abertura** ("Transformamos dados em decisões..."): em `index.html`, procure `data-palavras`. As frases ficam separadas por `|`.
- **Faixa de temas que desliza** (Python, Machine Learning...): em `index.html`, procure `FAIXA DE TEMAS`. A lista aparece duas vezes; mude as duas iguais.
- **Rede animada no fundo da abertura**: em `js/main.js`, ajuste `QUANTIDADE` (mais ou menos pontos) e `DISTANCIA` (alcance das linhas).
- **Deixar o site parado:** em `index.html`, apague a linha `<script src="js/main.js"></script>` (perto do fim). O site continua funcionando, só sem movimento.

Quem configurou o celular ou o computador para "reduzir movimento" já vê o site sem animações, automaticamente.

---

## Problemas comuns

- **Mudei e o site não atualizou:** espere 2 minutos e recarregue com **Ctrl+Shift+R**. Confira a aba **Actions** do repositório: um ✅ verde indica que a publicação terminou; um ❌ vermelho indica erro.
- **A página ficou toda bagunçada:** provavelmente uma tag ficou aberta ou foi apagada (um `<` ou `>` a menos). Desfaça a última mudança (receita 10).
- **Acentos aparecendo estranhos:** o arquivo precisa estar em UTF-8. Editando pelo GitHub isso já é automático.
