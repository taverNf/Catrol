import '../css/lista.css'

function Lista( props ) {

  const categoria = props.categoria
  const listaDeItens = props.item


  const listaMapeada = listaDeItens.length > 0 ? listaDeItens.map(item =>
    <>
      <li key={item.id} className="lista">
        Nome: {item.nome} <br />
        Cor: {item.cor} <br />
        Peso: {item.peso}kg
      </li>
    </>
  ) : <p className="lista">Nenhum item encontrado.</p>


  return <div className="container-lista">
    <h1>{categoria ? categoria : "Categoria"}</h1>
    <ul>{listaMapeada}</ul>
  </div>
}

export default Lista