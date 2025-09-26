import { useState } from "react";

function Likes() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Like / Deslike</h2>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setLikes(likes + 1)} style={{ marginRight: "10px" }}>
          👍 Curtir
        </button>
        <button onClick={() => setDislikes(dislikes + 1)}>
          👎 Não curtir
        </button>
      </div>

      <p>Likes: {likes}</p>
      <p>Dislikes: {dislikes}</p>
    </div>
  );
}

export default Likes;
