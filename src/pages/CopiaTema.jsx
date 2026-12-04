import React from 'react'
import { Lead, TlDr, Callout, Figure, Steps, Step, SectionTitle, GlossaryWord } from '../components/UI.jsx'

export default function CopiaTema({ openLightbox }) {
  return (
    <section>
      <h1>Sempre faça uma cópia do tema antes de mexer</h1>
      <Lead>
        Essa é a regra mais importante desse guia inteiro. Antes de testar qualquer mudança no site, duplique o{' '}
        <GlossaryWord word="tema" /> e mexa na cópia — nunca direto no que está publicado.
      </Lead>

      <TlDr>
        Online Store → no tema que está no ar → clique nos <strong>"..."</strong> → <strong>Duplicate</strong>.
        Agora você tem uma cópia idêntica, invisível pro cliente, pra testar à vontade. Só quando estiver tudo
        aprovado é que essa cópia vira o site de verdade, com o botão <strong>Publish</strong>.
      </TlDr>

      <SectionTitle>Por que isso é tão importante</SectionTitle>
      <Callout type="danger" title="O que pode dar errado sem a cópia">
        Se você edita o tema publicado direto e algo sai errado — um texto some, uma imagem não carrega, um botão
        quebra — o cliente vê isso <strong>na hora</strong>, enquanto você ainda está tentando consertar. Com uma
        cópia, qualquer erro fica só na sua tela, e dá tempo de corrigir com calma antes de qualquer pessoa ver.
      </Callout>
      <p>
        Pensa assim: é a diferença entre rabiscar um cartaz de rascunho antes de pendurar na vitrine, ou já sair
        riscando o cartaz que está exposto pro público. A cópia é o rascunho.
      </p>

      <SectionTitle>Como duplicar um tema</SectionTitle>
      <Steps>
        <Step>Vá em <strong>Online Store</strong>, no menu lateral.</Step>
        <Step>
          No cartão do tema que está publicado (ele aparece destacado, no topo, com um botão "Edit theme"), clique
          nos <strong>três pontinhos "..."</strong> ao lado desse botão.
        </Step>
        <Step>No menu que abre, clique em <strong>"Duplicate"</strong>.</Step>
        <Step>
          Em alguns segundos aparece uma cópia nova na lista de temas, com um nome parecido (ex.: "Cicatribio
          (cópia)"). Essa cópia não afeta o site ao vivo de jeito nenhum.
        </Step>
      </Steps>
      <Figure
        src="./img/16-tema-duplicate-menu.png"
        caption='Menu de ações do tema publicado: "Duplicate" cria uma cópia exata, separada do site ao vivo.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como saber se estou editando uma cópia (e não o site ao vivo)</SectionTitle>
      <p>
        Todo tema que não está publicado mostra um selo <strong>"Draft"</strong> (rascunho) ao lado do nome, tanto
        na lista de temas quanto dentro do próprio editor. Antes de salvar qualquer coisa, dá uma olhada rápida
        nesse selo — se ele não estiver ali, você está no tema ao vivo.
      </p>
      <Figure
        src="./img/17-editor-tema-visao-geral.png"
        caption='O selo "Draft", ao lado do nome do tema, no topo do editor. Se esse selo não aparecer, cuidado: você está editando o site ao vivo.'
        onOpen={openLightbox}
      />

      <SectionTitle>Como publicar a cópia (quando tudo estiver aprovado)</SectionTitle>
      <Steps>
        <Step>Volte pra <strong>Online Store</strong> (fora do editor).</Step>
        <Step>Ache a cópia na lista de temas, mais abaixo (ela não aparece no topo, só o tema ao vivo fica lá).</Step>
        <Step>
          Clique nos <strong>"..."</strong> dessa cópia e escolha <strong>"Publish"</strong> — ou abra a cópia e
          use o botão "Publish" no canto superior direito do editor.
        </Step>
        <Step>
          Pronto: essa cópia vira o novo tema ao vivo. O tema que estava publicado antes não some — ele fica na
          lista como um tema comum, funcionando como um backup automático.
        </Step>
      </Steps>
      <Callout type="tip" title="Quer que outra pessoa veja antes de publicar, sem ela mexer na Shopify?">
        Dentro do editor da cópia, use o botão de "Preview" (o ícone de olho, perto do topo) pra pegar um link de
        visualização. Quem receber esse link vê exatamente como o site vai ficar, sem poder editar nada — ótimo pra
        mandar pra aprovação antes de publicar de vez.
      </Callout>
    </section>
  )
}
