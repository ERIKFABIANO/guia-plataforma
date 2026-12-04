import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, Badge, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function Cupons({ openLightbox }) {
  return (
    <section>
      <h1>Cupons de desconto</h1>
      <Lead>Tem dois lugares pra criar cupom — a diferença é se ele está "ligado" a algum afiliado ou não.</Lead>

      <TlDr>
        Cupom <strong>com comissão de afiliado</strong> → cria no <strong>BixGrow</strong>.<br />
        Cupom <strong>geral, sem afiliado</strong> → cria na <strong>Yampi</strong>.<br />
        Em nenhum dos dois casos você mexe direto na Shopify.
      </TlDr>

      <Callout type="danger" title="Isso aqui é importante de verdade">
        Dentro da Shopify existe uma tela chamada <strong>Discounts</strong>. Lá tem só UM item, com um nome gigante e um
        aviso <strong>"DO NOT DELETE"</strong> (não apague). Esse item é controlado automaticamente pelo BixGrow e junta
        por trás dos panos todos os cupons de afiliado. <strong>Nunca edite ou apague isso</strong> — se mexer ali, a
        comissão de todos os afiliados para de funcionar.
      </Callout>
      <Figure
        src="./img/09-shopify-discounts.png"
        caption="Shopify → Discounts: é normal só aparecer essa UMA linha aí. Não mexer."
        onOpen={openLightbox}
      />

      <SectionTitle badge={<Badge tone="yampi">Yampi</Badge>}>
        Cupom geral (sem afiliado)
      </SectionTitle>
      <p>
        Use esse caminho quando for uma promoção da loja, tipo frete grátis, Black Friday, ou um desconto combinado
        que <strong>não</strong> precisa gerar comissão pra ninguém.
      </p>
      <Steps>
        <Step>Na Yampi, vai em <strong>Marketing → Cupons</strong>.</Step>
        <Step>Clica no botão <strong>"+ Novo cupom"</strong>, lá em cima à direita.</Step>
        <Step>
          Preenche o código (o que o cliente vai digitar), o tipo de desconto (%, valor fixo, ou frete grátis), até
          quando vale e quantas vezes pode ser usado.
        </Step>
      </Steps>
      <Figure
        src="./img/07-yampi-cupons-lista.png"
        caption='Yampi → Marketing → Cupons: a listona com todos os cupons, ativos e expirados, e quantas vezes cada um já foi usado.'
        onOpen={openLightbox}
      />

      <SectionTitle badge={<Badge tone="bixgrow">BixGrow</Badge>}>
        Cupom de afiliado (com comissão)
      </SectionTitle>
      <p>
        Use esse caminho sempre que o cupom for de uma pessoa específica que indica a Cicatribio — um{' '}
        <GlossaryWord word="afiliado" /> — porque é esse cadastro que faz a <GlossaryWord word="comissão" /> dela
        funcionar.
      </p>
      <Steps>
        <Step>Entra na Shopify → Apps → <strong>BixGrow Affiliate</strong>.</Step>
        <Step>No menu do BixGrow, clica em <strong>Coupons</strong>.</Step>
        <Step>Clica em <strong>"Assign coupon"</strong> (atribuir cupom).</Step>
        <Step>
          Escolhe o afiliado da lista e o "modelo" de desconto (hoje só existe o "Cicatribio Lovers", que dá 10% de
          desconto pro comprador).
        </Step>
        <Step>Pronto — o BixGrow cria o código sozinho e já deixa ligado àquele afiliado.</Step>
      </Steps>
      <Figure
        src="./img/08-bixgrow-cupons-lista.png"
        caption='BixGrow → Coupons: cada linha é o cupom de UM afiliado (ex.: ELKE, YASMIM, JOSIEL...). Todos usando o mesmo modelo "Cicatribio Lovers".'
        onOpen={openLightbox}
      />

      <Callout type="tip" title="Pergunta mágica pra nunca errar">
        "Esse desconto precisa fazer alguém ganhar comissão?" <strong>Sim</strong> → BixGrow. <strong>Não</strong> → Yampi.
      </Callout>
    </section>
  )
}
