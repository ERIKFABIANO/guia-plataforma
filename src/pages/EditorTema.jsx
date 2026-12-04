import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function EditorTema({ openLightbox, goTo }) {
  return (
    <section>
      <h1>Seções, blocos, banners e textos</h1>
      <Lead>
        Toda alteração visual do site — trocar uma foto, mudar uma frase, adicionar um bloco novo — acontece num
        único lugar: o <strong>editor de temas</strong>, dentro da Shopify.
      </Lead>

      <TlDr>
        Shopify → menu lateral, em <strong>"Sales channels"</strong> → <strong>Online Store</strong> → botão{' '}
        <strong>"Edit theme"</strong> no tema que está no ar. Isso abre o editor, com a lista de seções à esquerda e
        o preview do site à direita.
      </TlDr>

      <Callout type="danger" title="Antes de continuar">
        Nunca mexa direto no tema que está publicado (ao vivo) pra "testar" uma coisa. Qualquer mudança que você
        salvar ali, o cliente vê na hora. Sempre faça uma cópia primeiro — veja a página{' '}
        <a className="link" onClick={() => goTo('copia-tema')}>Sempre faça uma cópia primeiro</a> pra entender como
        e por quê.
      </Callout>

      <SectionTitle>Onde fica o "Online Store"</SectionTitle>
      <p>
        Dentro da Shopify, o menu lateral esquerdo tem várias seções. A que controla o site (visual, páginas, menu)
        fica logo abaixo de "Analytics", num grupinho chamado <strong>"Sales channels"</strong>. É ali — não em
        "Settings", nem em "Content" — que mora o editor de temas.
      </p>
      <Figure
        src="./img/15-sidebar-online-store.png"
        caption='Menu lateral da Shopify: "Online Store" fica dentro de "Sales channels". Logo abaixo tem "Apps", onde ficam os programinhas conectados (Bling, BixGrow, etc.).'
        onOpen={openLightbox}
      />
      <Steps>
        <Step>No menu lateral, clique em <strong>Online Store</strong>.</Step>
        <Step>Vai aparecer um cartão com o preview do site e o nome do tema atual.</Step>
        <Step>Clique no botão <strong>"Edit theme"</strong> (ou "Customize", dependendo da tela) pra abrir o editor.</Step>
      </Steps>

      <SectionTitle>Seção x bloco — qual é a diferença</SectionTitle>
      <p>
        Pensa na página como uma prateleira de loja. Uma <GlossaryWord word="seção" /> é a prateleira inteira — por
        exemplo, "Resultados clínicos" ou "Nosso time". Um <GlossaryWord word="bloco" /> é cada item dentro dela —
        dentro de "Resultados clínicos" tem um bloco pra cada par de fotos de antes/depois; dentro de "Nosso time"
        tem um bloco pra cada pessoa da equipe.
      </p>
      <p>
        Essa diferença importa porque às vezes você quer <strong>adicionar mais um item</strong> dentro de algo que
        já existe (um bloco novo) e às vezes você quer <strong>um pedaço novo de página</strong> (uma seção nova).
      </p>
      <Figure
        src="./img/17-editor-tema-visao-geral.png"
        caption='O editor de temas aberto. À esquerda, a lista de seções da página (Cabeçalho, Template, Rodapé). O selo "Draft" ao lado do nome do tema confirma que essa é uma cópia, não o site ao vivo.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como adicionar uma seção</SectionTitle>
      <Steps>
        <Step>
          No editor, passe o mouse entre duas seções já existentes (ou no fim da lista) até aparecer o link{' '}
          <strong>"Add section"</strong>.
        </Step>
        <Step>Clique nele. Abre um painel com a lista de todas as seções disponíveis no tema.</Step>
        <Step>Procure pelo nome (tem uma busca no topo) ou role a lista, e clique na que você quer.</Step>
        <Step>A seção já aparece na página, com um conteúdo de exemplo — é só preencher com o conteúdo de verdade.</Step>
      </Steps>
      <Figure
        src="./img/18-add-section-painel.png"
        caption='Painel "Add section": lista de todas as seções que existem no tema, prontas pra usar.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como adicionar um bloco</SectionTitle>
      <p>
        Funciona do mesmo jeito, mas <strong>dentro</strong> de uma seção que já existe. Alguns exemplos: adicionar
        mais um caso de antes/depois em "Resultados clínicos", mais uma pessoa em "Nosso time", mais uma pergunta em
        "Perguntas frequentes".
      </p>
      <Steps>
        <Step>Clique na seção, na lista à esquerda, pra selecioná-la (ela abre e mostra os blocos que já tem).</Step>
        <Step>No fim da lista de blocos daquela seção, clique em <strong>"Add block"</strong>.</Step>
        <Step>Escolha o tipo de bloco na lista que aparece (ex.: "Caso antes/depois", "Título", "Texto").</Step>
        <Step>Preencha os campos do bloco novo no painel que abre à esquerda.</Step>
      </Steps>
      <Figure
        src="./img/20-add-block-painel.png"
        caption='Dentro da seção "Resultados clínicos", clicando em "Add block" aparecem os tipos de bloco possíveis ali: Título, Texto, Caso antes/depois.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como trocar um banner ou qualquer imagem</SectionTitle>
      <Steps>
        <Step>Clique na seção ou no bloco que tem a imagem (o painel de configurações abre à esquerda).</Step>
        <Step>
          Procure o campo de imagem — geralmente mostra uma miniatura da foto atual e o tamanho recomendado em
          pixels (ex.: "1920 x 790 px" pro desktop, "780 x 1000 px" pro celular).
        </Step>
        <Step>Clique em cima da miniatura. Aparece um menu: <strong>"Change"</strong>.</Step>
        <Step>
          Clique em <strong>"Select from library"</strong> pra escolher uma imagem que já foi enviada antes, ou em{' '}
          <strong>"Add files"</strong>, dentro da biblioteca, pra subir um arquivo novo do computador.
        </Step>
        <Step>Depois de escolher, clique em <strong>"Done"</strong>. A imagem já atualiza no preview.</Step>
      </Steps>
      <Figure
        src="./img/21-trocar-banner.png"
        caption='Campos de imagem de um banner: uma miniatura pra versão desktop e outra pra versão mobile, cada uma com o tamanho ideal indicado embaixo.'
        onOpen={openLightbox}
      />
      <Figure
        src="./img/22-trocar-banner-menu.png"
        caption='Ao clicar na miniatura: "Select from library" (escolher uma foto já enviada) ou "Explore free images" (banco de imagens grátis da Shopify).'
        onOpen={openLightbox}
      />
      <Figure
        src="./img/23-biblioteca-imagens.png"
        caption='Biblioteca de imagens da loja. "Add files" sobe uma imagem nova do computador; as pastas organizam o que já foi enviado antes (Resultados clinicos, Time, Banners e home...).'
        onOpen={openLightbox}
      />
      <Callout type="tip" title="Tamanho da imagem importa">
        Sempre que o campo mostrar um tamanho recomendado (ex.: 1920×790px), tente subir uma imagem nesse tamanho ou
        bem perto dele. Uma imagem muito menor fica borrada esticada; uma muito maior deixa o site mais lento pra
        carregar.
      </Callout>

      <SectionTitle>Como trocar um texto</SectionTitle>
      <p>
        A maioria dos textos do site (títulos, parágrafos, nomes de botão) é editada do mesmo jeito simples: clique
        na seção ou no bloco, ache o campo de texto no painel à esquerda, apague e digite o novo texto.
      </p>
      <Figure
        src="./img/19-secao-selecionada-configuracoes.png"
        caption='Seção selecionada: o painel à esquerda mostra campos de texto comuns ("Etiqueta antes", "Etiqueta depois") — é só clicar no campo e escrever.'
        onOpen={openLightbox}
      />
      <Callout type="info" title="Esse texto não está aqui?">
        Se você clicar na seção e não achar o texto que precisa mudar (por exemplo, a lista de "destaques" de um
        produto específico, ou uma pergunta frequente), ele provavelmente não está no tema — está num{' '}
        <GlossaryWord word="metacampo" />, direto na página daquele produto. Veja a página{' '}
        <a className="link" onClick={() => goTo('metacampos')}>Metacampos</a>.
      </Callout>

      <SectionTitle>Salvar e ver o resultado</SectionTitle>
      <Steps>
        <Step>
          Toda mudança no editor já aparece na prévia à direita na hora — mas ainda não está salva.
        </Step>
        <Step>
          Clique em <strong>"Save"</strong>, no canto superior direito, pra gravar de verdade.
        </Step>
        <Step>
          Se você estiver editando uma <strong>cópia</strong> do tema (o normal, veja a página sobre duplicar),
          "Save" só atualiza essa cópia — o site ao vivo continua igual até alguém publicar essa cópia.
        </Step>
      </Steps>
    </section>
  )
}
