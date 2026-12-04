import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, Cards, Card, Badge, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function Afiliados({ openLightbox }) {
  return (
    <section>
      <h1>Programa de afiliados (CicatribioLovers)</h1>
      <Lead>Tem duas "páginas de afiliados" diferentes. É fácil confundir, então vamos separar bem as duas.</Lead>

      <TlDr>
        A página que <strong>explica</strong> o programa fica no próprio site (edita no tema). O lugar onde o{' '}
        <GlossaryWord word="afiliado" /> de verdade entra, vê o link dele e a comissão é um site <strong>separado</strong>,
        do BixGrow, e isso não se edita no tema.
      </TlDr>

      <Cards>
        <Card tone="shopify" title="1. Página de divulgação (dentro do site)">
          É a página pública "Seu conteúdo inspira cuidado..." que qualquer visitante vê em{' '}
          <code>cicatribio.com.br/pages/cicatribiolovers</code>. Serve só pra <strong>convidar</strong> as pessoas a
          participarem.
          <br /><br />
          <strong>Pra editar:</strong> igual qualquer outra página do site, no editor de temas da Shopify.
        </Card>
        <Card tone="bixgrow" title="2. Portal do afiliado (fora do site)">
          É onde o afiliado se cadastra de verdade, faz login, pega o link/cupom dele e acompanha quanto já ganhou.
          Fica num endereço separado: <code>cicatribio-2.bixgrow.com</code>.
          <br /><br />
          <strong>Pra editar:</strong> dentro do app BixGrow Affiliate (não é página do tema).
        </Card>
      </Cards>

      <Figure
        src="./img/14-site-pagina-afiliados.png"
        caption="A página de divulgação, do jeito que aparece pro público no site."
        onOpen={openLightbox}
      />

      <SectionTitle badge={<Badge tone="bixgrow">BixGrow</Badge>}>
        O painel do programa
      </SectionTitle>
      <p>Pra chegar lá: Shopify → Apps → <strong>BixGrow Affiliate</strong>. No menu dele você encontra:</p>
      <ul>
        <li><strong>Programs</strong> — as regras do programa (hoje: 15% de comissão) e o link de cadastro.</li>
        <li><strong>Affiliates</strong> — a lista de quem já se cadastrou. É aqui que se aprova ou recusa gente nova.</li>
        <li><strong>Coupons</strong> — criar o cupom de cada afiliado (explicado na página de Cupons).</li>
        <li><strong>Conversions</strong> — as vendas que já geraram comissão.</li>
        <li><strong>Payouts</strong> — quanto já foi aprovado e precisa ser pago pra cada um.</li>
      </ul>

      <Figure
        src="./img/10-bixgrow-dashboard.png"
        caption="O painel principal do BixGrow: números do dia e os links do portal (cadastro/login do afiliado)."
        onOpen={openLightbox}
      />

      <SectionTitle>Como aprovar um afiliado novo</SectionTitle>
      <Steps>
        <Step>Vai em BixGrow → <strong>Affiliates</strong>.</Step>
        <Step>Quem está esperando aprovação aparece com a etiqueta "Pending" (pendente) e dois botõezinhos na linha: um pra aprovar e outro pra recusar.</Step>
        <Step>Depois de aprovar, se a pessoa ainda não tiver um cupom, cadastra um pra ela (ver a página de Cupons).</Step>
      </Steps>
      <Figure
        src="./img/12-bixgrow-affiliates-lista.png"
        caption='BixGrow → Affiliates. Repare na linha com "Pending" no topo: é um cadastro novo, esperando sua aprovação.'
        onOpen={openLightbox}
      />

      <SectionTitle>As regras do programa</SectionTitle>
      <Figure
        src="./img/11-bixgrow-programs.png"
        caption="BixGrow → Programs: a comissão combinada (15%) e o link que vocês divulgam pra quem quer virar afiliado."
        onOpen={openLightbox}
      />

      <SectionTitle>Pagar a comissão</SectionTitle>
      <p>
        Quando um afiliado acumula comissão aprovada, é ali que fica guardado o valor que a Cicatribio precisa pagar
        pra ele.
      </p>
      <Figure
        src="./img/13-bixgrow-payouts.png"
        caption="BixGrow → Payouts: o saldo aprovado de cada afiliado, pronto pra gerar o pagamento."
        onOpen={openLightbox}
      />
    </section>
  )
}
