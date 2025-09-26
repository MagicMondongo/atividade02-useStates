import { useState } from "react";

function Carrinho() {
  const [quantidade, setQuantidade] = useState(1);
  const [valor] = useState(50); // preço fixo por item

  const aumentar = () => {
    setQuantidade(quantidade + 1);
  };

  const diminuir = () => {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1);
    }
  };

  const total = quantidade * valor;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Carrinho de Compras</h2>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={diminuir} style={{ marginRight: "10px" }}>
          -
        </button>
        <span>Quantidade: {quantidade}</span>
        <button onClick={aumentar} style={{ marginLeft: "10px" }}>
          +
        </button>
      </div>

      <p>Preço unitário: R$ {valor.toFixed(2)}</p>
      <p>
        <strong>Total: R$ {total.toFixed(2)}</strong>
      </p>
    </div>
  );
}

export default Carrinho
