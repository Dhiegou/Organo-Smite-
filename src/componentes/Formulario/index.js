import { useState } from "react";
import Botao from "../Botao";
import CampoTexto from "../CampoTexto";
import ListaSuspensa from "../ListaSuspensa";
import "./Formulario.css";

const Formulario = (props) => {
  const [nome, setNome] = useState("");
  const [mitologia, setMitologia] = useState("");
  const [imagem, setImagem] = useState("");
  const [funcao, setFuncao] = useState("");

  const aoSalvar = (evento) => {
    evento.preventDefault();
    props.aoDeusCadastrado({
      nome,
      mitologia,
      imagem,
      funcoes: funcao,
    });
    setNome("");
    setMitologia("");
    setImagem("");
    setFuncao("");
  };

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <h2>Preencha os dados para criar o card do Deus</h2>
        <CampoTexto
          obrigatorio={true}
          label="Nome"
          placeholder="Digite o nome do personagem."
          valor={nome}
          aoAlterado={(valor) => setNome(valor)}
        />
        <CampoTexto
          obrigatorio={true}
          label="Mitologia"
          placeholder="Qual mitologia pertence?"
          valor={mitologia}
          aoAlterado={(valor) => setMitologia(valor)}
        />
        <CampoTexto
          label="Imagem"
          placeholder="Digite o endereço URL da imagem."
          valor={imagem}
          aoAlterado={(valor) => setImagem(valor)}
        />
        <ListaSuspensa
          obrigatorio={true}
          label="Função"
          itens={props.funcoes}
          valor={funcao}
          aoAlterado={(valor) => setFuncao(valor)}
        />
        <Botao>Criar card</Botao>
      </form>
    </section>
  );
};

export default Formulario;
