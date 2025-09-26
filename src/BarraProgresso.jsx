import { useState } from "react";
import "./App.css"; // Certifique-se de importar o CSS

function BarraProgresso() {
  const [progresso, setProgresso] = useState(0);

  const aumentar = () => setProgresso(prev => Math.min(prev + 10, 100));
  const diminuir = () => setProgresso(prev => Math.max(prev - 10, 0));

  return (
    <div className="container">
      <h2>Barra de Progresso</h2>

      <div className="barra-fundo">
        <div
          className="barra-progresso"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <div className="botoes">
        <button onClick={diminuir}>-10%</button>
        <button onClick={aumentar}>+10%</button>
      </div>

      <p>Progresso: {progresso}%</p>
    </div>
  );
}
export default BarraProgresso;
