import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function Metacampos({ openLightbox }) {
  return (
    <section>
      <h1>Metacampos: quando o editor de temas não é suficiente</h1>
      <Lead>
        Nem todo texto do site mora no editor de temas. Informação que é <strong>específica de um produto</strong>{' '}
        — como a lista de destaques, as perguntas frequentes ou o passo a passo de uso — fica guardada direto na
        página daquele produto, num lugar chamado <GlossaryWord word="metacampo" />.
      </Lead>

      <TlDr>
        Texto que aparece <strong>igual em todo o site</strong> (cabeçalho, menu, rodapé) → editor de temas. Texto
        que muda <strong>de produto pra produto</strong> (destaques, "como usar", perguntas frequentes daquele
        produto) → Shopify → <strong>Products</strong> → abra o produto → role até <strong>"Product metafields"</strong>.
      </TlDr>

      <SectionTitle>Por que existe essa separação</SectionTitle>
      <p>
        O tema controla o <em>layout</em> — onde as coisas aparecem na tela, de que tamanho, em que ordem. Mas o
        conteúdo de cada produto (o Gel-creme 30g tem destaques diferentes do Gel-creme 100g, por exemplo) fica
        junto com o próprio produto, não dentro do tema. Assim, dá pra trocar a foto do produto sem precisar entrar
        no editor visual — e vice-versa.
      </p>

      <SectionTitle>Onde encontrar</SectionTitle>
      <Steps>
        <Step>No menu lateral da Shopify, clique em <strong>Products</strong>.</Step>
        <Step>Clique no produto que você quer editar.</Step>
        <Step>
          Role a página do produto pra baixo, passando pelas variantes. Antes do bloco de preço e estoque, tem uma
          seção chamada <strong>"Product metafields"</strong>.
        </Step>
      </Steps>
      <Figure
        src="./img/26-metacampos-produto.png"
        caption='Seção "Product metafields" na página de um produto: cada linha é uma informação própria daquele produto — perguntas frequentes, ingredientes-chave, como usar, destaques, etc.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como editar um texto simples</SectionTitle>
      <p>
        Alguns campos (como "Nota de segurança") são só uma caixa de texto — clique dentro, edite e pronto, salva
        junto com o resto da página do produto (botão "Save" no canto superior direito).
      </p>

      <SectionTitle>Como editar um campo de lista (ex.: "Destaques")</SectionTitle>
      <p>
        Campos como "Destaques", "Como usar (passos)" ou "Perguntas frequentes" são listas — cada item da lista é
        um cartãozinho separado, com título e texto próprios. Pra editar o texto de um item específico:
      </p>
      <Steps>
        <Step>Clique em cima do item que você quer mudar (ex.: "Acompanhamento pelo app").</Step>
        <Step>No menu que abre, clique em <strong>"View entry"</strong>.</Step>
        <Step>Abre uma tela separada, só com aquele item: edite o "Título" e o "Texto" ali.</Step>
        <Step>Feche a tela — a mudança já fica salva nesse item específico.</Step>
      </Steps>
      <Figure
        src="./img/27-metacampo-editar-texto.png"
        caption='Tela de edição de um item da lista "Destaques": campos de Título e Texto, bem simples de editar.'
        onOpen={openLightbox}
      />

      <Callout type="danger" title="Cuidado: um item pode estar em mais de um produto">
        Cada item dessas listas é "compartilhado" — se o mesmo destaque (ex.: "Fórmula livre de químicos pesados")
        aparece no Gel-creme 30g <strong>e</strong> no 100g, ele é o <strong>mesmo item</strong> nos dois, não uma
        cópia. Editar o texto ali muda nos dois produtos ao mesmo tempo. Se quiser um texto diferente só pra um
        produto, crie um item novo em vez de editar um que já é usado em outro lugar.
      </Callout>
    </section>
  )
}
