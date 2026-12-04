import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, SectionTitle } from '../components/UI.jsx'

export default function MenuSite({ openLightbox }) {
  return (
    <section>
      <h1>Menu do site</h1>
      <Lead>
        O menu de navegação (os links lá no topo do site: "Início", "Sobre nós", "Produtos"...) não fica dentro do
        editor de temas — ele é editado numa tela separada, chamada <strong>Menus</strong>.
      </Lead>

      <TlDr>
        Shopify → <strong>Content</strong> → <strong>Menus</strong>. Clique no menu que você quer mudar
        ("Menu principal" é o do topo do site; "Rodapé" é o do final da página) e edite os links ali.
      </TlDr>

      <SectionTitle>Onde encontrar</SectionTitle>
      <Steps>
        <Step>No menu lateral da Shopify, clique em <strong>Content</strong>.</Step>
        <Step>Clique em <strong>Menus</strong>.</Step>
        <Step>Você verá a lista de menus do site — pelo menos "Rodapé" e "Menu principal".</Step>
      </Steps>
      <Figure
        src="./img/24-menus-lista.png"
        caption='Shopify → Content → Menus: "Menu principal" é o do topo do site; "Rodapé" é o do final da página.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como editar os itens de um menu</SectionTitle>
      <Steps>
        <Step>Clique no nome do menu que você quer mudar (ex.: "Menu principal").</Step>
        <Step>Cada linha em "Menu items" é um link do menu.</Step>
        <Step>
          Pra reordenar, segure no ícone de pontinhos (⠿) à esquerda do item e arraste pra cima ou pra baixo.
        </Step>
        <Step>Pra editar um link que já existe, clique nele e troque o texto ou o destino.</Step>
        <Step>
          Pra adicionar um link novo, clique em <strong>"Add menu item"</strong>, escreva o nome que vai aparecer e
          escolha o destino (uma página do site, um produto, uma coleção, ou um link externo).
        </Step>
        <Step>Clique em <strong>"Save menu"</strong> no fim da página pra salvar.</Step>
      </Steps>
      <Figure
        src="./img/25-editar-menu.png"
        caption='Tela de edição do "Menu principal": cada linha é um link. A setinha "›" ao lado de "Onde comprar" indica que esse item tem um submenu dentro dele.'
        onOpen={openLightbox}
      />

      <Callout type="tip" title="Menu com submenu (dropdown)">
        Pra criar um submenu (tipo "Onde comprar" abrindo "Lojas" e "Distribuidores"), adicione o item normalmente
        e depois arraste outro item pra baixo dele, levemente pra direita — ele vira um "filho" daquele link e
        passa a abrir como dropdown.
      </Callout>

      <Callout type="info" title="Mudança aparece na hora?">
        Sim — diferente do tema, o menu não tem "cópia/rascunho". Qualquer alteração salva aqui já aparece pro
        cliente imediatamente. Vale conferir com calma antes de clicar em "Save menu".
      </Callout>
    </section>
  )
}
