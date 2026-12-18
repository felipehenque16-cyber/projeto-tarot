export const readings = [
  { id:'dia', icon:'☼', name:'Carta do dia', detail:'1 carta · leitura rápida', summary:'Uma pergunta para levar com você ao longo do dia.', mode:'single', focus:'autoconhecimento', prompt:'O que merece minha atenção hoje?', close:'Qual pequeno gesto caberia no seu dia de verdade?' },
  { id:'pergunta', icon:'✧', name:'Uma pergunta', detail:'1 carta · reflexão guiada', summary:'Olhe por outro ângulo para uma escolha, um desafio ou um próximo passo.', mode:'single', focus:'decisoes', questions:['O que está ao meu alcance agora?','O que eu talvez não esteja considerando?','Que próximo passo posso experimentar?'], close:'O que muda se você observar a situação sem tentar decidir tudo hoje?' },
  { id:'relacoes', icon:'♡', name:'Amor e vínculos', detail:'3 cartas · vida afetiva', summary:'Explore seus sentimentos, necessidades e possibilidades de diálogo.', mode:'three', focus:'amor', prompt:'Como posso cuidar melhor da maneira como me relaciono?', positions:['O que sinto', 'Do que preciso', 'Como posso agir'], close:'Escolha algo que você possa expressar com honestidade. A leitura não diz o que outra pessoa sente.' },
  { id:'mes', icon:'☾', name:'Próximos 30 dias', detail:'3 cartas · para o mês', summary:'Pense em uma prioridade para o mês e em como abrir espaço para ela.', mode:'three', focus:'autoconhecimento', prompt:'O que quero cultivar nos próximos 30 dias?', positions:['O que cultivar', 'O que pede atenção', 'Um passo possível'], close:'Escolha um passo pequeno que você possa revisar ao fim da semana, sem transformar a tiragem numa previsão.' },
  { id:'livre', icon:'✦', name:'Tiragem livre', detail:'1, 3 ou 5 cartas', summary:'Escolha o foco e o tamanho da tiragem do seu jeito.', mode:'single', focus:'autoconhecimento' }
];

export const questions = [
  ['Preciso saber tarot para começar?', 'Não. Cada carta traz uma interpretação, uma pergunta e uma sugestão prática. Você decide o que faz sentido levar da leitura.'],
  ['A leitura prevê o que vai acontecer?', 'Não. As cartas servem para refletir sobre o presente, não para prever acontecimentos nem tomar decisões por você.'],
  ['Posso ver a Carta do dia de novo?', 'Sim. A carta é sorteada de acordo com a data local do seu aparelho. A mesma data mantém a mesma carta.'],
  ['Preciso criar conta?', 'Não. Você pode usar todas as tiragens sem cadastro. As leituras e perguntas escolhidas não ficam salvas depois de atualizar a página.']
];

export function dailyCard(deck, date = new Date()) {
  const key = date.getFullYear()*10000 + (date.getMonth()+1)*100 + date.getDate();
  let hash = Math.imul(key ^ (key >>> 16), 0x45d9f3b);
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  return deck[((hash ^ (hash >>> 16)) >>> 0) % deck.length];
}

export function shuffledCards(deck, random = Math.random) {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
