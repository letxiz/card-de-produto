import fone from "./assets/fone.jpg";
import "./App.css";
function Card(){
  return(
    <div className="card">

      <div className="imagem">
        <img src={fone} alt="fone fofo"/>
      </div>
      <div className="conteudo">
        <h2> Fone de gatinho </h2>
        <p>
          Fone de gatinho com som de qualidade, aprova de água, sem fio.
        </p>
        <p>
          De R$ 120,00 por R$ 80,00
        </p>
        <button> Compre</button>
      </div>

    </div>

  );
}
export default Card;