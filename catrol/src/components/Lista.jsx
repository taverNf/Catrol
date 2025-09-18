import "../css/lista.css";

function Lista(props) {
  const categoria = props.categoria;
  const listaDeItens = props.item;

  const listaMapeada =
    listaDeItens.length > 0 ? (
      listaDeItens.map((item) => {
        return (
          <li key={item.id} className="lista">
            Id: {item.id} <br />
            Nome: {item.nome} <br />
            Sexo: {item.sexo} <br />
            Cor: {item.cor} <br />
            Peso: {item.peso}kg <br />
            Castrado(a): {item.castrado ? "Sim" : "Não"} <br />
            {item.juncao === "Adotado(a)" ? "Adotado(a) em:" : item.juncao === "Nasceu" ? "Data de nascimento:" : item.juncao === "Apareceu" ? "Apareceu em:" : "Data:"} {item.data} <br />
          </li>
        );
      })
    ) : (
      <p className="lista">Nenhum item encontrado.</p>
    );

  return (
    <div className="container-lista">
      <h1>{categoria}</h1>
      <ul>{listaMapeada}</ul>
    </div>
  );
}

export default Lista;
