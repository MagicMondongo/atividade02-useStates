import { useState } from "react";

function ControleNota() {
  const [nome, setNome] = useState("");
  const [nota, setNota] = useState("");

  const resultado =
    nota === ""
      ? ""
      : nota >= 7
      ? "Aprovado"
      : "Reprovado";

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Controle de Nota</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Nome do Aluno: </label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome"
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Nota do Aluno: </label>
        <input
          type="number"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          placeholder="Digite a nota"
        />
      </div>

      {nome && nota !== "" && (
        <p>
          O aluno <strong>{nome}</strong> está:{" "}
          <strong>{resultado}</strong>
        </p>
      )}
    </div>
  );
}

export default ControleNota
