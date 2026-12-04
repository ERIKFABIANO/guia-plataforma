import React from 'react'
import { Lead, TlDr, Callout, Figure, Badge, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function Pedidos({ openLightbox }) {
  return (
    <section>
      <h1>Pedidos e vendas</h1>
      <Lead>Onde ver se uma venda foi paga, em que etapa ela está, e se já foi enviada.</Lead>

      <TlDr>
        Pra acompanhar uma venda do começo ao fim, <strong>use sempre a Yampi</strong>. A Shopify mostra os mesmos
        pedidos, mas o foco dela é outro: envio.
      </TlDr>

      <SectionTitle badge={<Badge tone="yampi">Yampi</Badge>}>
        Vendas → Pedidos
      </SectionTitle>
      <p>
        Todo pedido passa por um caminho, igual uma esteira. Esses são os "estados" que aparecem como abas lá em cima:
      </p>
      <div className="pipeline">
        {['Aguardando pagamento', 'Pedido autorizado', 'Pagamento aprovado', 'Produtos em separação', 'Faturado', 'Pronto para envio', 'Em transporte', 'Entregue'].map((s, i, arr) => (
          <React.Fragment key={s}>
            <span className="pipeline-step">{s}</span>
            {i < arr.length - 1 && <span className="pipeline-sep">›</span>}
          </React.Fragment>
        ))}
      </div>

      <Figure
        src="./img/02-yampi-pedidos-lista.png"
        caption='Yampi → Vendas → Pedidos. As abas no topo (Aguardando pagamento, Pagamento aprovado, Faturado...) filtram por etapa.'
        onOpen={openLightbox}
      />

      <p>
        Clicando em qualquer pedido da lista, você vê tudo sobre aquela venda: quem comprou, o que comprou, como pagou,
        a nota fiscal dela e o rastreio da entrega.
      </p>

      <SectionTitle badge={<Badge tone="shopify">Shopify</Badge>}>
        Orders (Pedidos)
      </SectionTitle>
      <p>
        Os mesmos pedidos aparecem aqui também — é tipo um "espelho". Mas aqui o que importa é o{' '}
        <GlossaryWord word="fulfillment" />: já foi despachado ou ainda não?
      </p>
      <Figure
        src="./img/03-shopify-pedidos-lista.png"
        caption='Shopify → Orders. Repare na coluna "Channel": aparece "Yampi - Cicatribio", confirmando de onde veio a venda.'
        onOpen={openLightbox}
      />

      <Callout type="tip" title="Resumindo em uma frase">
        Quer saber se o cliente já pagou, se já tem nota, se já foi entregue? Vai na <strong>Yampi</strong>.
        Quer só conferir se o pacote já foi despachado pros Correios/transportadora? Pode olhar na <strong>Shopify</strong> também.
      </Callout>
    </section>
  )
}
