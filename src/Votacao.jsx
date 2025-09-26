import { useState } from "react";

function Votacao() {
  const [opcaoA, setOpcaoA] = useState(0);
  const [opcaoB, setOpcaoB] = useState(0);
  const [opcaoC, setOpcaoC] = useState(0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Votação de Opções</h2>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setOpcaoA(opcaoA + 1)}>
          Votar Cleiton
        </button>
        <button onClick={() => setOpcaoB(opcaoB + 1)} style={{ marginLeft: "10px" }}>
          Votar Taffe
        </button>
        <button onClick={() => setOpcaoC(opcaoC + 1)} style={{ marginLeft: "10px" }}>
          Votar Rodrigo
        </button>
      </div>

      <h3>Placar de Votos:</h3>
      <p>Cleiton: {opcaoA} votos</p>
      <p>Taffe: {opcaoB} votos</p>
      <p>Rodrigo: {opcaoC} votos</p>
    </div>
  );
}

export default Votacao;
