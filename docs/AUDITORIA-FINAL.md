# Auditoria visual e de qualidade — Flora Recanto

Dezembro de 2026 · etapas 3 (refinamento de UI/UX) e 4 (auditoria final)

## Como foi verificado

- Capturas reais da página inteira em 360, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px de largura.
- Medição automática, em cada largura, de: rolagem lateral, erros de console, imagens ampliadas além da resolução do arquivo (o script lê o tamanho real do arquivo carregado, já considerando o corte de `object-fit`), distorção de proporção, quebra de telefones e botões, alvos de toque menores que 24 px e fontes efetivamente renderizadas.
- Teste funcional de todos os links, da rolagem de cada item do menu (desktop e celular), do menu mobile (abrir, fechar, Esc, foco preso, retorno do foco), do diálogo da arte, da ordem de tabulação e do foco visível.
- Lighthouse 12.8 (mobile) e medição de LCP com throttling aplicado.

## Problemas encontrados e corrigidos

| Área | Problema | Correção |
|---|---|---|
| Hero | Foto ampliada 1,2× (só ~450 px úteis do arquivo esticados para 541 px) | Novo recorte do original em 480×600 px nativos, com três suculentas, vaso e pedrinhas; moldura limitada a 480 px |
| Hero | Título genérico ("Um pouco mais de verde…") | Slogan real da marca, tirado das artes: "Plante amor, colha bem-estar." |
| Hero | Lista decorativa que repetia o texto; no celular "Acessórios" ficava órfão sobre a faixa verde | Trocada por endereço (abre o Maps) e telefone (liga); no celular, a faixa verde nasce atrás da foto |
| Hero | Destaque repetia o slogan | Mostra o horário confirmado de domingo (vem de `business.hours`) |
| Header | A faixa verde do hero cortava "Dicas e inspirações" ao meio | Cabeçalho com fundo sólido desde o topo |
| Menu | Ordem diferente da ordem das seções na página | Ordem alinhada: Floricultura → Plantas → Dicas → Jardinagem → Contato |
| Menu mobile | Ao tocar num item, a rolagem parava no meio do caminho (body travado) | Fecha, libera a rolagem e só então rola; o foco vai para a seção |
| Categorias | Três linguagens misturadas (ilustração chapada, hibisco pintado, foto) e tile de ~1040 px de altura | Sistema único de seis ilustrações (mesmo quadro, disco, paleta e traço); grid em zigue-zague com altura igual por linha |
| Flores de sol | Ilustração ampliada 1,49× e ~300 px vazios ao lado | Exibida no máximo em tamanho nativo (360 px); colunas centralizadas verticalmente |
| Tipografia | Nomes científicos em itálico falso (Figtree itálica não carregada) | Fraunces itálica real, já carregada (convenção botânica) |
| Tipografia | Texto acessível de botões caindo em Arial | `font: inherit` em botões e campos |
| Jardinagem | Legenda da 1ª arte escondida atrás da 2ª; no celular sobrava "/ar"; no notebook, títulos apertados | Legendas removidas; até 1100 px as artes ficam lado a lado sem sobreposição; empilhadas no celular |
| Galeria | Capa ampliada 1,08× em 1024 px | Layout de 3 colunas mantido até 901 px |
| Contato | Botão "Abrir no Google Maps" sobre o mapa (cobriria a atribuição do Google) e endereço repetido | Ação em barra abaixo do mapa, sem repetir o endereço |
| Horários | Dia e hora separados por um espaço largo | Exibição compacta: "Domingo 8h às 12h" |
| CTA | Marca d'água atrás do parágrafo | Deslocada para o canto, com menos opacidade |
| Rodapé | Telefone quebrando em duas linhas em 1024 px | Sem quebra; rodapé em 2 colunas até 1100 px |
| Conteúdo | A mesma lista de produtos repetida 3 vezes seguidas; "luvas, pá e ancinho" duplicado | Textos reescritos sem redundância |
| Conteúdo | "Vasos e cachepôs" citados sem confirmação | Removidos (etapa 2) |
| Toque | "Voltar ao topo" com 23 px de altura | 32 px |

## Resultado medido (servidor local)

- 9 larguras: nenhuma rolagem lateral, nenhum erro de console, nenhuma imagem ampliada ou distorcida, nenhum alvo de toque < 24 px.
- Fontes renderizadas: Fraunces (300, 350, 400 + itálica) e Figtree (400, 500, 600), todas carregadas; nenhum fallback.
- Lighthouse mobile: Performance 95 · Acessibilidade 100 · Boas práticas 100 · SEO 100. CLS 0.
- LCP com throttling aplicado (4G lento + CPU 4×): 2,0 s. No modo simulado do Lighthouse: 2,8 s.
- Todos os 12 destinos de link existem; links externos com `target="_blank"` e `rel="noopener noreferrer"`.

## Imagens que precisam de versões melhores

| Imagem | Situação | O que pedir |
|---|---|---|
| Foto do hero (suculentas) | 480 px de largura útil: nítida em telas comuns, levemente suave em telas retina | Foto original da loja com ≥ 1000×1250 px |
| Dona Ivete | Recorte da arte ilustrada (385 px) | Foto real da proprietária, retrato, ≥ 800×1200 px |
| Ilustrações das 10 flores | 360 px, recortadas da arte | Arquivo original da arte em alta resolução |
| Capa "A natureza mais perto de você" | 851 px (capa do Facebook) | Arquivo original da capa |
| Categorias | Ilustrações próprias (sem foto da loja) | 6 fotos reais da loja, uma por categoria, na mesma luz e enquadramento |

## Assinatura NOCTRA

Implementada de forma opcional em `src/data/site.js` (`credits`): texto pequeno ("Desenvolvido por NOCTRA") no rodapé, no mesmo tom do copyright, sem logotipo e sem link enquanto não houver um endereço oficial. Deve permanecer na versão final apenas com autorização do proprietário. Para remover, use `show: false`.
