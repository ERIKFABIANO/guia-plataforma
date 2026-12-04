import React from 'react'
import { Lead, TlDr, Callout, FlowDiagram, Cards, Card, SectionTitle } from '../components/UI.jsx'
import { GlossaryWord } from '../components/UI.jsx'

export default function Inicio({ goTo }) {
  return (
    <section>
      <h1>Bem-vindo(a)! Vamos destrinchar isso juntos.</h1>
      <Lead>
        Esse guia existe pra você conseguir mexer na loja da Cicatribio <strong>sem precisar chamar a gente toda hora</strong>.
        Nada de termo técnico sem explicação — se aparecer uma palavra esquisita, ela vai estar sublinhada,
        é só clicar que a gente explica.
      </Lead>

      <TlDr>
        A loja da Cicatribio não é "um site só". São <strong>4 sistemas diferentes</strong>, cada um cuidando de uma parte.
        Pense neles como 4 funcionários diferentes de uma loja física.
      </TlDr>

      <SectionTitle>Pensa assim: é como uma loja física</SectionTitle>
      <Cards>
        <Card tone="shopify" title="Shopify = a vitrine e as prateleiras">
          É onde ficam as fotos dos produtos, os textos, os preços, o site bonito que o cliente vê.
          Se você quer mudar uma foto, um texto ou criar uma página nova — é aqui.
        </Card>
        <Card tone="yampi" title="Yampi = o caixa da loja">
          É quem realmente recebe o dinheiro do cliente (cartão, Pix, boleto) e quem sabe em que
          pé está cada venda: já pagou? já foi enviado? já chegou?
        </Card>
        <Card tone="bling" title="Bling = o contador">
          É quem emite a nota fiscal de verdade, aquele documento que o governo exige. Depois que o
          contador emite a nota, alguém avisa o caixa (a Yampi) que "esse pedido já tem nota".
        </Card>
        <Card tone="bixgrow" title="BixGrow = o programa de indicação">
          Cuida de quem indica a Cicatribio pra amigos (os afiliados) e calcula quanto cada um
          ganha de comissão quando a indicação vira venda.
        </Card>
      </Cards>

      <SectionTitle>O caminho de uma venda, do começo ao fim</SectionTitle>
      <FlowDiagram
        items={[
          { title: 'Cliente compra', subtitle: 'no site (Shopify)' },
          { title: 'Paga', subtitle: 'na Yampi' },
          { title: 'Ganha comissão', subtitle: 'se usou cupom de afiliado' },
          { title: 'Nota é emitida', subtitle: 'no Bling' },
          { title: 'Vira "Faturado"', subtitle: 'de volta na Yampi' },
        ]}
      />

      <Callout type="info" title="Dica de ouro">
        Toda vez que você não souber onde mexer, pergunte pra você mesmo(a):{' '}
        <strong>"isso é sobre o visual do site, sobre dinheiro/pedido, sobre nota fiscal, ou sobre afiliado?"</strong>{' '}
        A resposta já te diz se é Shopify, Yampi, Bling ou BixGrow.
      </Callout>

      <p style={{ marginTop: 32 }}>
        Tem uma palavra chata tipo <GlossaryWord word="ERP" /> ou <GlossaryWord word="checkout" /> em algum lugar? Pode
        clicar nela a qualquer momento, ou dar uma olhada geral na página{' '}
        <a className="link" onClick={() => goTo('glossario')}>Palavras difíceis</a>.
      </p>

      <p>
        Pronto? Usa o menu do lado (ou o botão "Mostrar menu" lá em cima, se estiver no celular) pra ir direto no que você precisa agora.
      </p>
    </section>
  )
}
