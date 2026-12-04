import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, Badge, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function NotaFiscal({ openLightbox }) {
  return (
    <section>
      <h1>Nota fiscal</h1>
      <Lead>A nota fiscal de verdade (aquela que vale pro governo) nasce no Bling. Depois, o número dela é colado na Yampi.</Lead>

      <TlDr>
        Emite a nota no <strong>Bling</strong> → copia o número/chave → cola na <strong>Yampi, dentro do pedido</strong> → o pedido muda sozinho pra "Faturado".
      </TlDr>

      <Callout type="warn" title="Sobre as imagens do Bling aqui embaixo">
        A gente ainda não tem o login de acesso ao <GlossaryWord word="ERP" /> (o Bling) pra tirar print da tela de
        verdade de vocês. As imagens dessa parte são só ilustrativas, pra dar uma ideia de como é — a tela real pode
        ter uma cara um pouco diferente. Assim que alguém tiver o acesso, dá pra trocar por prints reais.
      </Callout>

      <SectionTitle>O caminho completo, passo a passo</SectionTitle>
      <Steps>
        <Step>O pedido chega pago lá na Yampi (status "Pagamento aprovado").</Step>
        <Step>
          No <strong>Bling</strong>, alguém emite a <GlossaryWord word="NF-e" /> desse pedido. O Bling já recebeu os
          dados do pedido automaticamente, então só precisa conferir e clicar em emitir.
        </Step>
        <Step>
          O Bling conversa com o <GlossaryWord word="SEFAZ" /> (o órgão do governo) e a nota volta autorizada, com um
          número, uma série e uma "chave de acesso" (um código bem grande).
        </Step>
        <Step>
          Com esses dados em mãos, volta pra <strong>Yampi</strong>: abre o pedido, vai na aba{' '}
          <strong>"Nota fiscal"</strong> e clica em <strong>"Incluir Nota Fiscal"</strong>.
        </Step>
        <Step>Preenche número, data de emissão e, se tiver à mão, série/chave/link da nota.</Step>
        <Step>Salva — e pronto, o pedido já vira "Faturado" sozinho (tem uma caixinha marcada pra isso).</Step>
      </Steps>

      <SectionTitle badge={<Badge tone="yampi">Yampi</Badge>}>
        Onde colar a nota em cada pedido
      </SectionTitle>
      <p>Abra o pedido (Vendas → Pedidos → clica nele) e procura a aba "Nota fiscal":</p>
      <Figure
        src="./img/05-yampi-nota-fiscal-aba.png"
        caption='Pedido → aba "Nota fiscal". Quando ainda não tem nota anexada, aparece esse aviso amarelo.'
        onOpen={openLightbox}
      />
      <Figure
        src="./img/06-yampi-incluir-nota-fiscal.png"
        caption='Clicando em "Incluir Nota Fiscal": número, data de emissão, série, chave e link — tudo isso vem do Bling. A caixinha já vem marcada pra mudar o status pra "Faturado" quando você salvar.'
        onOpen={openLightbox}
      />

      <SectionTitle badge={<Badge tone="bling">Bling</Badge>}>
        Onde emitir a nota de verdade
      </SectionTitle>
      <p>De um jeito bem simples, dentro do Bling:</p>
      <ul>
        <li>Os pedidos pagos já chegam lá sozinhos (ele conversa com a Shopify/Yampi automaticamente).</li>
        <li>Você acha o pedido numa lista parecida com "Vendas → Pedidos" (só que dentro do Bling).</li>
        <li>Clica em algo como <strong>"Gerar NF-e"</strong> ou "Emitir nota".</li>
        <li>Espera a autorização (geralmente é rápido) e já pode baixar o PDF/XML da nota.</li>
        <li>O número e a chave que aparecem ali são os mesmos que você vai colar na Yampi.</li>
      </ul>
    </section>
  )
}
