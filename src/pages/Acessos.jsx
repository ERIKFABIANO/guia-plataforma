import React from 'react'
import { Lead, Figure, SectionTitle } from '../components/UI.jsx'

const ROWS = [
  ['Editar texto/foto do site', 'Shopify → Online Store → Edit theme'],
  ['Fazer uma cópia do tema pra testar', 'Shopify → Online Store → "..." no tema → Duplicate'],
  ['Publicar uma cópia de tema aprovada', 'Shopify → Online Store → "..." na cópia → Publish'],
  ['Editar texto que é só de um produto (destaques, FAQ)', 'Shopify → Products → o produto → Product metafields'],
  ['Mudar o menu do site (topo ou rodapé)', 'Shopify → Content → Menus'],
  ['Ver se uma venda foi paga', 'Yampi → Vendas → Pedidos'],
  ['Colar a nota fiscal de um pedido', 'Yampi → o pedido → aba "Nota fiscal"'],
  ['Emitir a nota fiscal de verdade', 'Bling'],
  ['Criar cupom geral (sem comissão)', 'Yampi → Marketing → Cupons'],
  ['Criar cupom de afiliado', 'Shopify → Apps → BixGrow Affiliate → Coupons'],
  ['Aprovar um afiliado novo', 'Shopify → Apps → BixGrow Affiliate → Affiliates'],
  ['Pagar comissão de afiliado', 'Shopify → Apps → BixGrow Affiliate → Payouts'],
]

export default function Acessos({ openLightbox }) {
  return (
    <section>
      <h1>Onde entrar em cada coisa</h1>
      <Lead>Essa página é só pra consulta rápida — bate o olho, acha a linha e já sabe pra onde ir.</Lead>

      <Figure
        src="./img/01-shopify-apps-instalados.png"
        caption="Shopify → Settings → Apps: todos os programinhas conectados na loja (Bling, BixGrow Affiliate, Mercado Pago e outros)."
        onOpen={openLightbox}
      />

      <SectionTitle>Tabela "eu preciso de... → eu vou em..."</SectionTitle>
      <table className="lookup-table">
        <thead>
          <tr><th>Eu preciso de...</th><th>Eu vou em...</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([need, where]) => (
            <tr key={need}>
              <td>{need}</td>
              <td><strong>{where}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
