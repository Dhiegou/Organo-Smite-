import Deus from "../Deus";
import "./Funcoes.css";

const Funcoes = (props) => {
  return (
    props.deuses.length > 0 && (
      <section
        className="funcao"
        style={{ backgroundColor: props.corSecundaria }}
      >
        <h3 style={{ borderColor: props.corPrimaria }}>{props.nome}</h3>
        <div className="funcoes">
          {(props.deuses || []).map((deus, index) => (
            <Deus
              corDeFundo={props.corPrimaria}
              key={index}
              nome={deus.nome}
              mitologia={deus.mitologia}
              imagem={deus.imagem}
            />
          ))}
        </div>
      </section>
    )
  );
};

// ou tambem

//     (props.deuses.length > 0) ? <section
//       className="funcao"
//       style={{ backgroundColor: props.corSecundaria }}
//     >
//       <h3 style={{ borderColor: props.corPrimaria }}>{props.nome}</h3>
//       <div className="funcoes">
//         {(props.deuses || []).map((deus, index) => (
//           <Deus
//             key={index}
//             nome={deus.nome}
//             mitologia={deus.mitologia}
//             imagem={deus.imagem}
//           />
//         ))}
//       </div>
//     </section>
//     : ""
//   );
// };

//Isso se chama renderização condicional

export default Funcoes;
