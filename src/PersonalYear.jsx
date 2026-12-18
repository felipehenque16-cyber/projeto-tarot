import { useState } from 'react';
import { personalYear, yearThemes } from './personalYear.js';

const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

export default function PersonalYear() {
  const [fields, setFields] = useState({day:'',month:'',year:String(new Date().getFullYear())});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const update = (event) => {
    setFields(current=>({...current,[event.target.name]:event.target.value}));
    setError('');
    setResult(null);
  };
  const calculate = (event) => {
    event.preventDefault();
    const day = Number(fields.day), month = Number(fields.month), year = Number(fields.year);
    const value = personalYear(day,month,year);
    if (!value) {
      setError('Confira se o dia existe no mês informado e se o ano está entre 1900 e 2199.');
      return;
    }
    setError('');
    setResult({...value,day,month,year});
  };
  const theme = result ? yearThemes[result.number] : null;
  return <section className="lume-year" id="numero-do-ano" aria-labelledby="lume-year-title">
    <div className="lume-year-intro">
      <p className="lume-label"><span aria-hidden="true"/> Numerologia</p>
      <h2 id="lume-year-title">Número do Ano</h2>
      <p>Descubra seu Ano Pessoal e use o tema como ponto de partida para pensar no que quer cultivar.</p>
      <details>
        <summary>Como a conta é feita?</summary>
        <p>Somamos o dia e o mês em que você nasceu com o ano escolhido. Depois, somamos os algarismos até chegar a um número de 1 a 9. O ano em que você nasceu não entra na conta.</p>
      </details>
    </div>
    <div className="lume-year-panel">
      <form aria-label="Calcular número do ano" onSubmit={calculate}>
        <div className="lume-year-fields">
          <label>Dia de nascimento<input name="day" type="number" inputMode="numeric" min="1" max="31" required value={fields.day} onChange={update}/></label>
          <label>Mês de nascimento<select name="month" required value={fields.month} onChange={update}><option value="">Selecione</option>{months.map((month,i)=><option key={month} value={i+1}>{month}</option>)}</select></label>
          <label>Ano da leitura<input name="year" type="number" inputMode="numeric" min="1900" max="2199" required value={fields.year} onChange={update}/></label>
        </div>
        {error&&<p role="alert" className="lume-year-error">{error}</p>}
        <button type="submit" className="primary-button">Calcular meu Número do Ano</button>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {result&&<div className="lume-year-result">
          <p className="lume-year-calculation">Ano Pessoal em {result.year}: <strong>{result.number}</strong></p>
          <h3>{theme[0]}</h3>
          <p><b>Para refletir:</b> {theme[1]}</p>
          <p><b>Para experimentar:</b> {theme[2]}</p>
          <p className="lume-year-equation">{result.day} + {result.month} + {result.year} = {result.steps.join(' → ')}</p>
        </div>}
      </div>
      <p className="lume-year-note">Exercício simbólico, não uma previsão. O cálculo é feito no seu navegador, sem enviar nem salvar os dados.</p>
    </div>
  </section>;
}
