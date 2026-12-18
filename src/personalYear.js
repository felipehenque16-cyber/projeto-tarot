const daysByMonth = [31,29,31,30,31,30,31,31,30,31,30,31];

export function personalYear(day, month, year) {
  if (![day,month,year].every(Number.isInteger) || month < 1 || month > 12 || day < 1 || day > daysByMonth[month-1] || year < 1900 || year > 2199) return null;
  const total = day + month + year;
  const steps = [total];
  while (steps.at(-1) > 9) steps.push([...String(steps.at(-1))].reduce((sum,digit)=>sum+Number(digit),0));
  return {number:steps.at(-1),total,steps};
}

export const yearThemes = {
  1: ['Iniciativa', 'Que ideia pequena eu gostaria de começar por conta própria?', 'Reserve vinte minutos para dar um primeiro passo.'],
  2: ['Parceria', 'Onde eu posso pedir ajuda ou escutar com mais atenção?', 'Combine uma conversa que você vem adiando.'],
  3: ['Expressão', 'O que eu quero expressar sem me cobrar perfeição?', 'Experimente escrever, desenhar ou conversar só pelo prazer de criar.'],
  4: ['Estrutura', 'Que rotina simples me ajudaria a sustentar o que importa?', 'Escolha um compromisso semanal que caiba no seu tempo.'],
  5: ['Exploração', 'Que mudança pequena poderia me mostrar outra possibilidade?', 'Teste algo diferente sem precisar decidir de imediato.'],
  6: ['Cuidado', 'De que cuidado eu preciso para também poder cuidar dos outros?', 'Transforme uma necessidade sua em um pedido concreto.'],
  7: ['Pausa', 'O que eu consigo notar quando diminuo o ritmo?', 'Separe um momento sem tela para pensar ou anotar.'],
  8: ['Responsabilidade', 'Onde quero usar melhor meu tempo, energia ou recursos?', 'Escolha uma prioridade e renegocie um compromisso que compete com ela.'],
  9: ['Encerramento', 'O que posso concluir ou deixar ir sem apagar o que aprendi?', 'Dê um passo para fechar uma pendência com gentileza.']
};
