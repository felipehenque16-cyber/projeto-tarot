import { useState } from 'react';
import { minorCards } from './minorArcana.js';
import TarotArtwork from './TarotArtwork.jsx';
import PersonalYear from './PersonalYear.jsx';
import lumeCover from './lume-cover.svg';
import { readings, questions, dailyCard, shuffledCards } from './readings.js';
import { ArrowDown, ArrowRight, RotateCcw, Leaf, Menu, X } from 'lucide-react';

const cards = [
  {name:'O Louco',number:'0',symbol:'✳',keyword:'O primeiro passo',theme:'começos',meaning:'Existe uma parte sua que já está pronta para experimentar o novo. O Louco fala sobre dar espaço à curiosidade, mesmo sem ter todas as respostas. Nem todo caminho precisa estar desenhado antes de você começar.',reflection:'O que você faria hoje se não precisasse ter certeza do resultado?',advice:'Dê um passo pequeno, mas verdadeiro. Confie mais na experiência do que na necessidade de controlar cada detalhe.'},
  {name:'O Mago',number:'I',symbol:'✧',keyword:'Iniciativa e criação',theme:'potencial',meaning:'O Mago lembra que você já tem recursos importantes nas mãos. Talvez falte organizar as ideias e transformar intenção em movimento. É um convite para reconhecer suas habilidades e usá-las com presença.',reflection:'Qual recurso ou habilidade você tem deixado de lado?',advice:'Escolha uma ideia e transforme-a em uma ação concreta. Começar também é uma forma de ganhar clareza.'},
  {name:'A Sacerdotisa',number:'II',symbol:'☾',keyword:'Escuta interior',theme:'intuição',meaning:'Nem tudo precisa de uma resposta imediata. A Sacerdotisa convida ao silêncio, à observação e à confiança naquilo que você percebe antes mesmo de conseguir explicar.',reflection:'Que resposta pode aparecer quando você desacelera?',advice:'Reserve um momento sem distrações. Observe o que sente antes de buscar opiniões de fora.'},
  {name:'A Imperatriz',number:'III',symbol:'❀',keyword:'Cuidado e florescimento',theme:'abundância',meaning:'A Imperatriz fala sobre nutrir o que importa. Ideias, relações e projetos precisam de tempo e cuidado para crescer. Também lembra que descanso e prazer fazem parte de uma vida fértil.',reflection:'O que na sua vida está pedindo mais cuidado?',advice:'Alimente o que deseja ver florescer. Permita-se receber cuidado também.'},
  {name:'O Imperador',number:'IV',symbol:'♜',keyword:'Estrutura e firmeza',theme:'limites',meaning:'O Imperador traz a importância de construir bases sólidas. Planejamento, responsabilidade e limites podem oferecer a segurança necessária para seguir em frente sem se perder no caminho.',reflection:'Em que área da vida você precisa estabelecer uma estrutura?',advice:'Defina prioridades e um próximo passo possível. Firmeza não precisa significar rigidez.'},
  {name:'O Hierofante',number:'V',symbol:'⌘',keyword:'Aprendizado e valores',theme:'sabedoria',meaning:'Esta carta convida a olhar para os ensinamentos que orientam suas escolhas. Tradições e conselhos podem ajudar, desde que façam sentido para quem você está se tornando.',reflection:'Quais valores realmente orientam suas decisões?',advice:'Aprenda com quem veio antes, mas não deixe de construir seu próprio entendimento.'},
  {name:'Os Enamorados',number:'VI',symbol:'♡',keyword:'Escolhas e vínculos',theme:'conexão',meaning:'Os Enamorados falam de conexão, mas também de escolhas alinhadas com aquilo em que você acredita. Relações saudáveis começam quando existe espaço para verdade, diálogo e respeito.',reflection:'Qual escolha seria mais coerente com o que você sente?',advice:'Busque conversas honestas. Escolha a partir dos seus valores, não apenas do medo de desagradar.'},
  {name:'O Carro',number:'VII',symbol:'➶',keyword:'Direção e movimento',theme:'determinação',meaning:'O Carro representa movimento com intenção. Há forças diferentes acontecendo ao mesmo tempo, e o desafio é encontrar direção sem desperdiçar energia tentando controlar tudo.',reflection:'Para onde você quer direcionar sua energia agora?',advice:'Escolha um objetivo prioritário e avance com constância. Pequenos ajustes também fazem parte do caminho.'},
  {name:'A Justiça',number:'VIII',symbol:'⚖',keyword:'Clareza e equilíbrio',theme:'responsabilidade',meaning:'A Justiça pede honestidade consigo e com as circunstâncias. É um bom momento para observar fatos, reconhecer responsabilidades e buscar decisões equilibradas.',reflection:'Que situação merece ser vista com mais objetividade?',advice:'Separe o que você sabe do que está supondo. Decida com clareza e responsabilidade.'},
  {name:'O Eremita',number:'IX',symbol:'✧',keyword:'Pausa e discernimento',theme:'introspecção',meaning:'O Eremita não representa solidão como ausência, mas como espaço para escutar a própria voz. Às vezes, diminuir o ritmo é o que permite enxergar o próximo trecho da jornada.',reflection:'De que ruído você precisa se afastar para se ouvir?',advice:'Respeite seu tempo. Uma pausa consciente pode revelar o que a pressa esconde.'},
  {name:'A Roda da Fortuna',number:'X',symbol:'◎',keyword:'Ciclos e mudança',theme:'movimento',meaning:'A vida se move em ciclos. A Roda da Fortuna lembra que algumas mudanças fogem do nosso controle, mas a maneira como respondemos a elas continua sendo uma escolha.',reflection:'O que você pode aceitar como parte de um ciclo que está mudando?',advice:'Adapte a rota sem abandonar o que é essencial para você.'},
  {name:'A Força',number:'XI',symbol:'∞',keyword:'Coragem gentil',theme:'autodomínio',meaning:'A Força fala de coragem que não precisa fazer barulho. Paciência, presença e gentileza podem ser mais transformadoras do que tentar vencer tudo pela intensidade.',reflection:'Onde você pode trocar cobrança por acolhimento?',advice:'Seja firme com o que importa e gentil com o seu processo.'},
  {name:'O Enforcado',number:'XII',symbol:'⌁',keyword:'Nova perspectiva',theme:'entrega',meaning:'O Enforcado sugere uma pausa para olhar a situação por outro ângulo. Nem todo impasse se resolve com mais esforço; às vezes, a mudança começa quando soltamos uma expectativa.',reflection:'O que muda quando você observa essa situação de outro lugar?',advice:'Não force uma resposta hoje. Experimente mudar a pergunta.'},
  {name:'A Morte',number:'XIII',symbol:'❋',keyword:'Transformação',theme:'renovação',meaning:'A Morte simboliza encerramentos e transformação, não uma previsão literal. Algo pode estar pedindo conclusão para que exista espaço para uma fase mais coerente com quem você é agora.',reflection:'O que você já sabe que precisa deixar terminar?',advice:'Reconheça o que cumpriu seu papel. Despedidas também podem abrir espaço.'},
  {name:'A Temperança',number:'XIV',symbol:'◒',keyword:'Ritmo e integração',theme:'harmonia',meaning:'A Temperança convida a encontrar um ritmo sustentável. Misturar experiências, ajustar expectativas e respeitar limites pode criar um equilíbrio mais real do que buscar perfeição.',reflection:'Que pequeno ajuste tornaria sua rotina mais leve?',advice:'Procure o meio-termo possível. Consistência vale mais do que intensidade passageira.'},
  {name:'O Diabo',number:'XV',symbol:'⛓',keyword:'Consciência e escolhas',theme:'apegos',meaning:'O Diabo ilumina padrões, dependências e desejos que podem estar ocupando espaço demais. A carta não julga: ela convida a perceber onde você ainda pode recuperar autonomia.',reflection:'Que hábito ou pensamento tem limitado suas escolhas?',advice:'Nomeie o padrão sem se culpar. A consciência é um primeiro passo para mudar.'},
  {name:'A Torre',number:'XVI',symbol:'ϟ',keyword:'Quebra de estruturas',theme:'despertar',meaning:'A Torre representa a revisão de estruturas que já não se sustentam. Mudanças podem ser desconfortáveis, mas também revelam verdades que estavam escondidas sob uma falsa segurança.',reflection:'Que certeza talvez precise ser revista?',advice:'Cuide do que é essencial e permita reconstruir com bases mais honestas.'},
  {name:'A Estrela',number:'XVII',symbol:'✷',keyword:'Esperança e confiança',theme:'renovação',meaning:'A Estrela traz um convite à esperança serena. Depois de períodos exigentes, ela lembra que recuperar a confiança pode acontecer aos poucos, em gestos simples de cuidado e autenticidade.',reflection:'O que ajuda você a recuperar a esperança?',advice:'Volte ao que faz bem e permita que a confiança seja reconstruída no seu próprio ritmo.'},
  {name:'A Lua',number:'XVIII',symbol:'☾',keyword:'Sensibilidade e mistério',theme:'incerteza',meaning:'A Lua fala de emoções, imaginação e incertezas. Nem tudo está nítido agora, e tudo bem. A carta pede atenção para não confundir receios com fatos.',reflection:'O que é fato e o que pode ser medo ou expectativa?',advice:'Vá com calma. Busque clareza antes de tirar conclusões definitivas.'},
  {name:'O Sol',number:'XIX',symbol:'☼',keyword:'Vitalidade e clareza',theme:'alegria',meaning:'O Sol ilumina aquilo que pode ser vivido com mais espontaneidade. É um lembrete para reconhecer conquistas, cultivar relações sinceras e não diminuir a própria alegria.',reflection:'Que conquista merece ser reconhecida por você?',advice:'Celebre o que já caminhou e compartilhe sua presença com quem faz bem.'},
  {name:'O Julgamento',number:'XX',symbol:'♧',keyword:'Despertar e revisão',theme:'chamado',meaning:'O Julgamento convida a olhar para a própria história com maturidade. Experiências passadas podem oferecer aprendizados sem precisar definir o que vem pela frente.',reflection:'Que aprendizado do passado pode ajudar na sua próxima escolha?',advice:'Reavalie sem se condenar. Você pode responder ao presente de um jeito novo.'},
  {name:'O Mundo',number:'XXI',symbol:'✺',keyword:'Integração e conclusão',theme:'realização',meaning:'O Mundo representa fechamento de ciclo e integração. É um convite para reconhecer o caminho percorrido, perceber o quanto mudou e se preparar para novos começos com mais repertório.',reflection:'O que você conquistou e ainda não reconheceu?',advice:'Honre seu percurso. Concluir uma etapa também é parte de seguir crescendo.'}
];

const fullDeck = [...cards, ...minorCards];

const focusMessages = {
  autoconhecimento: 'Observe o que esta carta desperta em você. Que necessidade, limite ou desejo pessoal merece ser escutado com mais atenção?',
  amor: 'Nas relações, esta carta pode abrir uma reflexão sobre diálogo, reciprocidade e cuidado. O que você precisa expressar ou compreender melhor?',
  trabalho: 'No trabalho e nos projetos, pense em como esta mensagem conversa com suas habilidades, prioridades e próximos passos possíveis.',
  decisoes: 'Diante de escolhas e mudanças, use esta imagem para considerar alternativas, reconhecer o que está sob seu controle e decidir com mais consciência.'
};

function App() {
  const [drawn, setDrawn] = useState(null);
  const [spread, setSpread] = useState([]);
  const [readingId, setReadingId] = useState('livre');
  const [guidedQuestion, setGuidedQuestion] = useState('');
  const activeReading = readings.find(item => item.id === readingId);
  const [mode, setMode] = useState('single');
  const [focus, setFocus] = useState('autoconhecimento');
  const [menuOpen, setMenuOpen] = useState(false);
  const [constellationName, setConstellationName] = useState('');
  const [constellationBirthDate, setConstellationBirthDate] = useState('');
  const [constellationRelations, setConstellationRelations] = useState(['pai', 'mae', 'conjuge']);
  const [constellationResult, setConstellationResult] = useState(false);
  const [constellationAnswers, setConstellationAnswers] = useState({});
  const [deckPool, setDeckPool] = useState([]);
  const [selectedCards, setSelectedCards] = useState([]);
  const [constellationRelationNames, setConstellationRelationNames] = useState({pai:'',mae:'',conjuge:''});
  const relationContent = {
    pai: {
      title: 'O vínculo com a figura paterna',
      theme: 'origem, referências e autonomia',
      reflection: 'A relação com a figura paterna pode tocar temas como reconhecimento, segurança, limites e a maneira como aprendemos a ocupar nosso espaço. Cada história é única: vale observar tanto o que foi oferecido quanto aquilo que você sentiu falta, sem reduzir toda a relação a uma única lembrança.',
      question: 'Que aprendizados dessa relação você deseja manter — e quais gostaria de construir de outro jeito?',
      invitation: 'Reconheça o que essa história representa para você. Sua trajetória também pode incluir escolhas próprias, limites e novas referências.',
      prompts: ['Que lembrança dessa relação ainda influencia a forma como você se enxerga?', 'Que valor ou aprendizado você deseja levar adiante, e que padrão prefere transformar?']
    },
    mae: {
      title: 'O vínculo com a figura materna',
      theme: 'cuidado, acolhimento e identidade',
      reflection: 'A relação com a figura materna pode despertar reflexões sobre cuidado, afeto, pertencimento e expectativas. Nem todas as experiências são iguais, e é possível reconhecer sentimentos diferentes ao mesmo tempo, sem precisar encontrar uma explicação definitiva para eles.',
      question: 'Quais formas de cuidado fizeram sentido para você e de que cuidado sente necessidade hoje?',
      invitation: 'Permita-se reconhecer suas necessidades atuais. Cuidar de si também pode significar estabelecer limites e construir formas próprias de acolhimento.',
      prompts: ['Em quais momentos você se sente acolhido(a) nessa relação?', 'Como você pode oferecer a si mesmo(a) o cuidado de que precisa hoje?']
    },
    conjuge: {
      title: 'O vínculo com seu cônjuge',
      theme: 'parceria, reciprocidade e escolhas',
      reflection: 'Uma relação conjugal é construída no encontro entre duas histórias, com expectativas, valores e maneiras diferentes de demonstrar afeto. Olhar para esse vínculo pode ajudar a perceber como vocês dialogam, dividem responsabilidades e preservam a individualidade dentro da parceria.',
      question: 'O que fortalece a parceria de vocês e que conversa merece mais espaço neste momento?',
      invitation: 'Escolha um gesto possível de diálogo ou cuidado mútuo. Uma relação saudável também precisa de respeito, autonomia e espaço para cada pessoa ser quem é.',
      prompts: ['O que faz você se sentir ouvido(a), respeitado(a) e acompanhado(a) nessa parceria?', 'Que conversa ou pequeno gesto poderia fortalecer a relação neste momento?']
    }
  };
  const toggleConstellationRelation = (relation) => {
    setConstellationRelations(current => current.includes(relation)
      ? current.filter(item => item !== relation)
      : [...current, relation]);
    setConstellationResult(false);
  };
  const clearReading = () => {
    setDrawn(null);
    setSpread([]);
    setDeckPool([]);
    setSelectedCards([]);
  };
  const chooseReading = (reading) => {
    setReadingId(reading.id);
    setGuidedQuestion(reading.questions?.[0] ?? '');
    setMode(reading.mode);
    setFocus(reading.focus);
    clearReading();
    document.getElementById('tiragem')?.focus({preventScroll:true});
  };
  const scrollToResult = () => window.setTimeout(() => {
    document.getElementById('reading')?.focus({preventScroll:true});
    document.getElementById('reading')?.scrollIntoView({block:'start'});
  }, 150);
  const showDailyCard = () => {
    setDrawn(dailyCard(fullDeck));
    scrollToResult();
  };
  const startDeck = () => {
    const shuffled = shuffledCards(fullDeck);
    setDeckPool(shuffled);
    setSelectedCards([]);
    setDrawn(null);
    setSpread([]);
  };
  const selectDeckCard = (card) => {
    if (selectedCards.some(item => item.name === card.name)) return;
    const next = [...selectedCards, card];
    setSelectedCards(next);
    const target = mode === 'single' ? 1 : mode === 'three' ? 3 : 5;
    if (next.length === target) {
      if (target === 1) setDrawn(card);
      else setSpread(next);
      setDeckPool([]);
      scrollToResult();
    }
  };

  return <div className="site-shell">
    <header className="lume-masthead">
      <div className="nav-wrap lume-nav">
        <a className="brand" href="#inicio" aria-label="Lume, início" onClick={()=>setMenuOpen(false)}><span className="brand-mark" aria-hidden="true">✦</span><span>lume<small>tarot & autoconhecimento</small></span></a>
        <button type="button" className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} onKeyDown={event=>{if(event.key==='Escape')setMenuOpen(false)}} aria-label={menuOpen?'Fechar menu':'Abrir menu'} aria-expanded={menuOpen} aria-controls="lume-nav-links">{menuOpen?<X/>:<Menu/>}</button>
        <nav id="lume-nav-links" aria-label="Navegação principal" className={menuOpen?'nav-links open':'nav-links'} onKeyDown={event=>{if(event.key==='Escape'&&menuOpen){setMenuOpen(false);document.querySelector('.lume-nav .menu-toggle')?.focus()}}}>
          <a href="#leituras" onClick={()=>setMenuOpen(false)}>Leituras</a>
          <a href="#experiencias" onClick={()=>setMenuOpen(false)}>Além das cartas</a>
          <a className="nav-cta" href="#leituras" onClick={()=>setMenuOpen(false)}>Fazer uma tiragem <ArrowRight size={16} aria-hidden="true"/></a>
        </nav>
      </div>
    </header>

    <main id="inicio">
      <section className="lume-cover" aria-labelledby="lume-title">
        <div className="lume-cover-inner">
          <div className="lume-cover-copy">
            <p className="lume-label"><span aria-hidden="true"/> Tarot para o presente</p>
            <h1 id="lume-title">Uma pausa para <em>se ouvir.</em></h1>
            <p className="lume-cover-description">Escolha suas cartas e encontre perguntas para olhar de outro jeito para o que você está vivendo.</p>
            <div className="lume-actions">
              <a className="lume-primary" href="#leituras">Escolher uma leitura <ArrowRight size={18} aria-hidden="true"/></a>
              <a className="lume-secondary" href="#constelacao">Explorar Constelação <ArrowDown size={16} aria-hidden="true"/></a>
            </div>
            <p className="lume-cover-note">Um exercício de reflexão, não de previsão.</p>
          </div>
          <figure className="lume-cover-figure" aria-hidden="true">
            <img src={lumeCover} alt="" width="600" height="480" fetchPriority="high"/>
            <figcaption><span>XVII</span> A Estrela</figcaption>
          </figure>
        </div>
      </section>

      <section className="lume-catalog" id="leituras" aria-labelledby="lume-catalog-title">
        <div className="lume-catalog-heading">
          <div><p className="lume-label"><span aria-hidden="true"/> O baralho do Lume</p><h2 id="lume-catalog-title">Qual leitura combina<br/> com o seu momento?</h2></div>
          <p>Da pausa rápida à tiragem mais completa. Escolha por onde começar, sem conta e sem pressa.</p>
        </div>
        <div className="lume-catalog-grid">
          {readings.map(reading => <a key={reading.id} data-reading={reading.id} href="#tiragem" className="lume-reading-card" onClick={()=>chooseReading(reading)}>
            <span className="lume-reading-icon" aria-hidden="true">{reading.icon}</span>
            <span className="lume-reading-detail">{reading.detail}</span>
            <h3>{reading.name}</h3>
            <p>{reading.summary}</p>
            <span className="lume-reading-action">Escolher leitura <ArrowRight size={16} aria-hidden="true"/></span>
          </a>)}
        </div>
      </section>

      <section className="lume-extras" id="experiencias" aria-labelledby="lume-extras-title">
        <h2 id="lume-extras-title">Além das cartas</h2>
        <div className="lume-extras-grid">
          <a className="lume-reading-card" href="#constelacao"><span className="lume-reading-icon" aria-hidden="true">✧</span><h3>Constelação Familiar</h3><p>Monte um mapa simbólico dos vínculos que você quer observar.</p><span className="lume-reading-action">Explorar vínculos <ArrowRight size={16} aria-hidden="true"/></span></a>
          <a className="lume-reading-card" href="#numero-do-ano"><span className="lume-reading-icon" aria-hidden="true">✺</span><h3>Número do Ano</h3><p>Calcule seu Ano Pessoal e encontre uma pergunta para refletir.</p><span className="lume-reading-action">Calcular meu ano <ArrowRight size={16} aria-hidden="true"/></span></a>
        </div>
      </section>

      <section className="lume-about" id="sobre" aria-labelledby="lume-about-title">
        <div className="lume-about-lead">
          <p className="lume-label"><span aria-hidden="true"/> O espaço</p>
          <h2 id="lume-about-title">As cartas abrem perguntas. <em>As respostas são suas.</em></h2>
          <p>Você não precisa conhecer tarot para começar. Escolha o que quer observar e leve da leitura só o que fizer sentido para você.</p>
        </div>
        <div className="lume-method" id="como-funciona">
          <h3>Como funciona</h3>
          <ol>
            <li><span aria-hidden="true">01</span><div><b>Pense em uma intenção</b><p>O que pede sua atenção agora?</p></div></li>
            <li><span aria-hidden="true">02</span><div><b>Escolha suas cartas</b><p>Faça uma tiragem de uma, três ou cinco cartas.</p></div></li>
            <li><span aria-hidden="true">03</span><div><b>Leve uma pergunta com você</b><p>Leia as interpretações como pontos de partida.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="constellation-section" id="constelacao">
        <div className="constellation-heading">
          <div className="section-kicker light">CONSTELAÇÃO FAMILIAR <span>✳</span></div>
          <h2>Nossa história também vive nos <em>laços que construímos.</em></h2>
          <p>Escolha os vínculos que você quer explorar e veja como eles aparecem num mapa simbólico. A proposta é refletir sobre a sua experiência, não interpretar ou diagnosticar a sua família.</p>
        </div>
        <details className="lume-constellation-guide">
          <summary>O que vou encontrar nessa experiência?</summary>
          <p>Você escolhe os vínculos que quer observar e recebe perguntas sobre cuidado, diálogo e limites. O mapa usa apenas os nomes ou apelidos que você digitar. Ele não mede proximidade, não atribui culpa e não substitui acompanhamento psicológico.</p>
        </details>
        <div className="constellation-panel constellation-form-panel">
          <div className="constellation-form-intro">
            <span className="constellation-form-symbol">✳</span>
            <div><div className="constellation-label">SUA JORNADA COMEÇA AQUI</div><h3>Vamos olhar para a sua história?</h3><p>Preencha seus dados e escolha um ou mais vínculos para a leitura integrada.</p></div>
          </div>
          <div className="constellation-fields">
            <label className="constellation-field"><span>SEU NOME</span><input type="text" value={constellationName} onChange={event=>{setConstellationName(event.target.value);setConstellationResult(false)}} placeholder="Como gostaria de ser chamado(a)?" maxLength="80" /></label>
            <label className="constellation-field"><span>SUA DATA DE NASCIMENTO (OPCIONAL)</span><input type="date" value={constellationBirthDate} onChange={event=>{setConstellationBirthDate(event.target.value);setConstellationResult(false)}} max={new Date().toISOString().slice(0,10)} /></label>
          </div>
          <div className="constellation-label relation-label">QUAIS VÍNCULOS VOCÊ DESEJA EXPLORAR?</div>
          <div className="constellation-relation-options">
            {[
              {id:'pai',label:'Pai',symbol:'☼',caption:'Figura paterna'},
              {id:'mae',label:'Mãe',symbol:'☾',caption:'Figura materna'},
              {id:'conjuge',label:'Cônjuge',symbol:'♡',caption:'Relação conjugal'}
            ].map(item=><button type="button" key={item.id} className={constellationRelations.includes(item.id)?'constellation-relation selected':'constellation-relation'} onClick={()=>toggleConstellationRelation(item.id)} aria-pressed={constellationRelations.includes(item.id)}><span>{item.symbol}</span><b>{item.label}</b><small>{item.caption}</small><i>{constellationRelations.includes(item.id)?'✓':'+'}</i></button>)}
          </div>
          {constellationRelations.length>0&&<div className="constellation-related-names">
            <div className="constellation-label">QUEM FAZ PARTE DA SUA HISTÓRIA?</div>
            <p>Informe o nome de cada pessoa selecionada para personalizar o mapa e a leitura.</p>
            <div className="constellation-fields constellation-person-fields">
              {constellationRelations.map(relation=><label className="constellation-field" key={relation}>
                <span>NOME {relation==='pai'?'DO PAI':relation==='mae'?'DA MÃE':'DO CÔNJUGE'}</span>
                <input type="text" value={constellationRelationNames[relation]} onChange={event=>{setConstellationRelationNames(current=>({...current,[relation]:event.target.value}));setConstellationResult(false)}} placeholder={relation==='pai'?'Nome do seu pai':relation==='mae'?'Nome da sua mãe':'Nome do seu cônjuge'} maxLength="80"/>
              </label>)}
            </div>
          </div>}
          <div className="constellation-submit-row">
            <p>Você pode selecionar um, dois ou os três vínculos.</p>
            <button className="primary-button" type="button" disabled={!constellationName.trim() || constellationRelations.length===0 || constellationRelations.some(relation=>!constellationRelationNames[relation]?.trim())} onClick={()=>setConstellationResult(true)}>Explorar meus vínculos <ArrowRight size={16}/></button>
          </div>
          {constellationResult&&<div className="constellation-reading" aria-live="polite">
            <div className="constellation-reading-top"><span>LEITURA REFLEXIVA INTEGRADA</span><span>✳</span></div>
            <h3>Um olhar para a sua história, {constellationName.trim().split(' ')[0]}.</h3>
            <p className="constellation-reading-meta">{constellationBirthDate&&<>Nascimento: {new Date(constellationBirthDate + 'T12:00:00').toLocaleDateString('pt-BR')} · </>}Vínculos escolhidos: {constellationRelations.length}</p>
            <p className="constellation-reading-opening">Cada vínculo faz parte de uma história maior: a sua. Não é necessário encontrar uma resposta única ou definir alguém como responsável por tudo o que você viveu. O convite é observar o que essas relações significam para você hoje.</p>
            <div className="constellation-family-map">
              <div className="constellation-map-heading"><span>MAPA SIMBÓLICO DOS VÍNCULOS</span><p>Uma representação dos laços que você escolheu observar.</p></div>
              <div className="constellation-map-stage">
                <div className="constellation-map-parent-row">
                  {constellationRelations.includes('pai')&&<div className="constellation-map-node"><span>☼</span><b>{constellationRelationNames.pai}</b><small>Pai</small></div>}
                  {constellationRelations.includes('mae')&&<div className="constellation-map-node"><span>☾</span><b>{constellationRelationNames.mae}</b><small>Mãe</small></div>}
                </div>
                {(constellationRelations.includes('pai')||constellationRelations.includes('mae'))&&<div className="constellation-map-connector constellation-map-parent-connector"/>}
                <div className="constellation-map-self"><span>✧</span><b>{constellationName.trim().split(' ')[0]}</b><small>VOCÊ</small></div>
                {constellationRelations.includes('conjuge')&&<><div className="constellation-map-connector constellation-map-partner-connector"/><div className="constellation-map-node constellation-map-partner"><span>♡</span><b>{constellationRelationNames.conjuge}</b><small>Cônjuge</small></div></>}
              </div>
              <p className="constellation-map-caption">Este mapa é simbólico: não representa hierarquia, proximidade ou qualidade dos relacionamentos.</p>
            </div>
            <div className="constellation-dossier-intro">
              <span>DOSSIÊ SISTÊMICO E REFLEXIVO</span>
              <h4>Uma leitura integrada da sua história</h4>
              <p>Este material organiza temas simbólicos ligados aos vínculos informados. Ele não calcula compatibilidade, não determina traços de personalidade e não identifica fatos ocultos sobre familiares. Use as interpretações como possibilidades de reflexão, nunca como diagnóstico ou sentença.</p>
            </div>
            <div className="dossier-overview-grid">
              <article><span>01 · PERTENCIMENTO</span><h4>O lugar de cada história</h4><p>As relações familiares podem influenciar a forma como construímos pertencimento e identidade. Reconhecer a própria história não significa concordar com tudo o que aconteceu, justificar atitudes prejudiciais ou abrir mão de limites.</p></article>
              <article><span>02 · EQUILÍBRIO</span><h4>Dar, receber e reciprocidade</h4><p>Relações sustentáveis precisam de troca possível, respeito e responsabilidade compartilhada. Observe se existe espaço para pedir ajuda, dizer não, reparar conflitos e reconhecer as necessidades de cada pessoa.</p></article>
              <article><span>03 · ORDEM E LIMITES</span><h4>Vínculos sem perder a autonomia</h4><p>É possível amar a família e, ao mesmo tempo, construir escolhas próprias. Limites saudáveis ajudam a diferenciar responsabilidades, proteger a intimidade e cultivar relações adultas com respeito mútuo.</p></article>
            </div>
            <div className="constellation-reading-connections">
              {constellationRelations.map((relation,index)=><article className="constellation-connection" key={relation}>
                <span>0{index+1} · {relationContent[relation].theme.toUpperCase()}</span>
                <h4>{relationContent[relation].title} · {constellationRelationNames[relation]}</h4>
                <p>{relationContent[relation].reflection}</p>
                <div className="dossier-block">
                  <h5>Leitura do vínculo</h5>
                  <p>{relationContent[relation].reflection}</p>
                  <h5>Possíveis temas para observar</h5>
                  <p>{relationContent[relation].theme}. Considere como esse vínculo aparece na sua história, quais aprendizados deseja preservar e quais padrões prefere transformar. Não existe uma interpretação única: sua experiência concreta é mais importante do que qualquer descrição pronta.</p>
                  <h5>Um movimento possível</h5>
                  <p>{relationContent[relation].invitation}</p>
                </div>
              </article>)}
            </div>
            <div className="constellation-integrated-note"><span>✧</span><div><b>Olhando para o conjunto</b><p>Esses vínculos podem se relacionar de maneiras diferentes na sua trajetória. Observe quais sentimentos, valores ou necessidades aparecem em comum — e também o que torna cada relação única. Você pode acolher sua história sem deixar que ela determine seus próximos passos.</p></div></div>
            <button className="reset-button" onClick={()=>setConstellationResult(false)}><RotateCcw size={14}/> Editar meus dados e vínculos</button>
          </div>}
        </div>
        <p className="constellation-footnote">Seu nome e data de nascimento servem apenas para personalizar a experiência; não determinam sua personalidade nem revelam fatos sobre sua família. As reflexões são simbólicas e não substituem acompanhamento psicológico ou terapêutico. Os dados não são enviados a um servidor nem salvos após atualizar a página.</p>
      </section>

      <section className="reading-section" id="tiragem" tabIndex={-1} aria-labelledby="tiragem-titulo">
        <div className="reading-heading">
          <div className="section-kicker"><span/> SEU MOMENTO, SUA PERGUNTA</div>
          <h2 id="tiragem-titulo">{activeReading.id==='livre'?<>O que merece sua <em>atenção hoje?</em></>:activeReading.name}</h2>
          <p>{activeReading.id==='livre'?'Escolha o foco e a quantidade de cartas.':activeReading.prompt||activeReading.summary}</p>
          <a className="lume-change-reading" href="#leituras">Ver todas as leituras</a>
        </div>
        {activeReading.questions&&<div className="lume-question">
          <label htmlFor="lume-guided-question">Qual pergunta você quer explorar?</label>
          <select id="lume-guided-question" value={guidedQuestion} onChange={event=>{setGuidedQuestion(event.target.value);clearReading()}}>
            {activeReading.questions.map(question=><option key={question}>{question}</option>)}
          </select>
        </div>}
        {activeReading.id==='livre'&&        <div className="reading-choices">
          <div className="choice-label">ESCOLHA O FOCO DA SUA REFLEXÃO</div>
          <div className="topic-options">{[['autoconhecimento','Olhar para mim'],['amor','Amor e relações'],['trabalho','Trabalho e caminhos'],['decisoes','Escolhas e mudanças']].map(([v,l])=><button key={v} className={focus===v?'topic-option selected':'topic-option'} onClick={()=>{setFocus(v);setDrawn(null);setSpread([]);setDeckPool([]);setSelectedCards([])}}>{l}</button>)}</div>
          <div className="mode-options"><button className={mode==='single'?'mode-option selected':'mode-option'} onClick={()=>{setMode('single');setDrawn(null);setSpread([]);setDeckPool([]);setSelectedCards([])}}>Uma carta<small>um olhar para o agora</small></button><button className={mode==='three'?'mode-option selected':'mode-option'} onClick={()=>{setMode('three');setDrawn(null);setSpread([]);setDeckPool([]);setSelectedCards([])}}>Três cartas<small>passado · presente · possibilidades</small></button><button className={mode==='five'?'mode-option selected':'mode-option'} onClick={()=>{setMode('five');setDrawn(null);setSpread([]);setDeckPool([]);setSelectedCards([])}}>Cinco cartas<small>uma visão mais ampla do momento</small></button></div>
        </div>}
        {activeReading.id==='dia' ? <div className="lume-daily-action">
          <p>Uma carta para a data de hoje, no horário do seu aparelho.</p>
          {!drawn&&<button type="button" className="primary-button" onClick={showDailyCard}>Revelar carta do dia <ArrowRight size={17} aria-hidden="true"/></button>}
        </div> : <div className="draw-area deck-draw-area">
          <div className="draw-instruction"><span className="tiny-star">✳</span><h3>{drawn||spread.length?'Sua tiragem está pronta.':deckPool.length?'Escolha suas cartas.':'O deck está esperando por você.'}</h3><p>{drawn||spread.length?'As cartas que você escolheu estão reveladas abaixo.':'O deck completo está virado para baixo. Clique nas cartas que deseja revelar.'}</p>
            {!deckPool.length&&<button className="primary-button" onClick={startDeck}>{drawn||spread.length?'Fazer nova tiragem':'Abrir o deck'} <ArrowRight size={17}/></button>}
            {deckPool.length>0&&<div className="deck-progress">Você escolheu {selectedCards.length} de {mode==='single'?1:mode==='three'?3:5} cartas</div>}
            {(drawn||spread.length>0)&&<button className="reset-button" onClick={()=>{setDrawn(null);setSpread([]);setDeckPool([]);setSelectedCards([])}}><RotateCcw size={14}/> Recomeçar</button>}
          </div>
          {deckPool.length>0&&<div className="deck-picker" aria-label="Escolha suas cartas">
            {deckPool.map((card,index)=>{
              const chosen=selectedCards.some(item=>item.name===card.name);
              return <button type="button" key={card.name} className={chosen?'deck-pick-card revealed':'deck-pick-card'} onClick={()=>selectDeckCard(card)} disabled={chosen||selectedCards.length>=(mode==='single'?1:mode==='three'?3:5)} aria-label={chosen?card.name:'Revelar esta carta'}>
                <span className="deck-pick-inner"><span className="deck-pick-back"><span>✳</span><i>✧</i><b>☾</b><small>LUME</small></span><span className="deck-pick-front"><TarotArtwork card={card} compact/></span></span>
              </button>;
            })}
          </div>}
        </div>}
        {spread.length>=3&&<div className="result spread-result" id="reading" tabIndex={-1}>
          <div className="result-top"><span>SUA TIRAGEM • {spread.length} CARTAS</span><span className="result-tag">FOCO: {focus.toUpperCase()}</span></div>
          <div className="focus-lens"><b>OLHAR PELO SEU FOCO</b><p>{focusMessages[focus]}</p></div>
          <div className={spread.length===5?"spread-grid spread-five":"spread-grid"}>{spread.map((card,i)=><article className="spread-card" key={card.name} style={{animationDelay:(i*180)+'ms'}}><div className="spread-position">{(activeReading.positions?.map((position,index)=>`0${index+1} · ${position}`) ?? (spread.length===5?['01 — CONTEXTO','02 — DESAFIO','03 — O QUE AJUDA','04 — O QUE OBSERVAR','05 — CAMINHO POSSÍVEL']:['01 — PASSADO','02 — PRESENTE','03 — POSSIBILIDADES']))[i]}</div><div className="mini-card"><TarotArtwork card={card} compact /></div><h3>{card.name}</h3><span className="spread-keyword">{card.keyword}</span><p>{card.meaning}</p><blockquote>“{card.reflection}”</blockquote><div className="spread-advice"><b>Um convite</b><p>{card.advice}</p></div></article>)}</div>
          <div className="spread-synthesis"><span>OLHANDO PARA O CONJUNTO</span><p>Que relação você percebe entre {spread.map((card,i)=><strong key={card.name}>{i>0?', ':''}{card.keyword.toLowerCase()}</strong>)}? A conexão que você faz entre essas imagens também faz parte da leitura.</p></div>
          {activeReading.close&&<p className="lume-reflection">{activeReading.close}</p>}
          <p className="result-disclaimer">Uma leitura simbólica para refletir sobre {focus==='amor'?'amor e relações':focus==='trabalho'?'trabalho e caminhos':focus==='decisoes'?'escolhas e mudanças':'autoconhecimento'}. As cartas não determinam o futuro.</p>
        </div>}
        {drawn&&<div className="result" id="reading" tabIndex={-1}>
          <div className="result-top"><span>SUA CARTA • {drawn.number} · FOCO: {focus.toUpperCase()}</span><span className="result-tag">{drawn.arcana === 'menores' ? 'ARCANOS MENORES' : 'ARCANOS MAIORES'}</span></div>
          <div className="result-content"><div className="result-symbol"><TarotArtwork card={drawn} /></div><div className="result-copy"><div className="section-kicker">UMA MENSAGEM PARA REFLETIR</div><h2>{drawn.name}</h2><h4>{drawn.keyword}</h4><div className="focus-lens"><b>OLHAR PELO SEU FOCO</b><p>{focusMessages[focus]}</p></div><p>{drawn.meaning}</p><blockquote>“{drawn.reflection}”</blockquote><div className="advice"><Leaf size={17}/><div><b>Um convite para hoje</b><p>{drawn.advice}</p></div></div></div></div>
          {(guidedQuestion||activeReading.close)&&<div className="lume-reflection">{guidedQuestion&&<b>{guidedQuestion}</b>}{activeReading.close&&<p>{activeReading.close}</p>}</div>}
          <p className="result-disclaimer">Esta leitura é um exercício simbólico de autoconhecimento. Use sua própria percepção para construir seus caminhos.</p>
        </div>}
      </section>

      <PersonalYear/>

      <section className="lume-faq" id="perguntas" aria-labelledby="lume-faq-title">
        <p className="lume-label"><span aria-hidden="true"/> Antes de escolher</p>
        <h2 id="lume-faq-title">Dúvidas comuns</h2>
        {questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>

      <section className="closing"><div className="closing-flower">✳</div><p>um lembrete gentil</p><h2>Você não precisa ter todas as respostas <em>agora.</em></h2><span>Às vezes, uma boa pergunta já muda bastante coisa.</span><a href="#tiragem" className="text-link">Voltar para minha carta <ArrowRight size={15}/></a></section>
    </main>
    <footer><a className="brand footer-brand" href="#inicio"><span className="brand-mark">l.</span><span>lume<small>tarot & autoconhecimento</small></span></a><span>Feito com intenção, curiosidade e cuidado.</span><span>© 2026 LUME</span></footer>
  </div>;
}

export default App;
