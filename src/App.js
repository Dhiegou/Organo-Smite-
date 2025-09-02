import { useState } from "react";
import Banner from "./componentes/Banner";
import Formulario from "./componentes/Formulario";
import Funcoes from "./componentes/Funcoes";
import Footer from "./componentes/Footer";

function App() {
  const funcoes = [
    {
      nome: "Mid",
      corPrimaria: "#ff6464",
      corSecundaria: "#ffe1e1",
    },
    {
      nome: "Support",
      corPrimaria: "#5afc5a",
      corSecundaria: "#d8ffd8",
    },
    {
      nome: "Jungle",
      corPrimaria: "#f9ea4b",
      corSecundaria: "#fdfcc4",
    },
    {
      nome: "Solo",
      corPrimaria: "#7ddbfc",
      corSecundaria: "#baeafd",
    },
    {
      nome: "ADC/Carry",
      corPrimaria: "#d085fb",
      corSecundaria: "#e2b5fd",
    },
  ];

  const [deuses, setDeuses] = useState([]);

  const aoNovoDeusAdicionado = (deus) => {
    setDeuses([...deuses, deus]);
  };

  return (
    <div className="App">
      <Banner />
      <Formulario
        funcoes={funcoes.map((funcoes) => funcoes.nome)}
        aoDeusCadastrado={(deus) => aoNovoDeusAdicionado(deus)}
      />
      {funcoes.map((funcoes) => (
        <Funcoes
          key={funcoes.nome}
          nome={funcoes.nome}
          corPrimaria={funcoes.corPrimaria}
          corSecundaria={funcoes.corSecundaria}
          deuses={deuses.filter((deus) => deus.funcoes === funcoes.nome)}
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
