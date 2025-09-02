import "./Deus.css";

const Deus = ({ nome, mitologia, imagem, corDeFundo }) => {
  return (
    <div className="deus">
      <div className="cabecalho" style={{backgroundColor: corDeFundo}}>
        <img src={imagem} alt={nome} />
      </div>
      <div className="rodape">
        <h4>{nome}</h4>
        <h5>{mitologia}</h5>
      </div>
    </div>
  );
};

export default Deus;
