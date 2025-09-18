import Lista from './components/Lista.jsx'
import Form from './components/Form.jsx'
import './css/app.css'
import { useEffect, useState } from 'react'

function App() {

  // const gatos = [
  //   {
  //     id: 1,
  //     nome: "Bruna",
  //     cor: "Cinza e branco rajado",
  //     peso: 3,
  //   },
  //   {
  //     id: 2,
  //     nome: "Abigail",
  //     cor: "Cinza e branco rajado",
  //     peso: 2,
  //   },
  //   {
  //     id: 3,
  //     nome: "Beiçola",
  //     cor: "Branco com manchas",
  //     peso: 2,
  //   },
  //   {
  //     id: 4,
  //     nome: "Celso",
  //     cor: "Branco com manchas",
  //     peso: 4,
  //   },
  //   {
  //     id: 5,
  //     nome: "Décio",
  //     cor: "Bege rajado",
  //     peso: 3,
  //   },
  // ]

  // const cachorros = [
  //   {
  //     id: 6,
  //     nome: "Toddy",
  //     cor: "Marrom e caramelo",
  //     peso: 10,
  //   },
  // ]

  const [gatos, setGatos] = useState(JSON.parse(localStorage.getItem("gatos")) || [])

  useEffect(() => {
    localStorage.setItem("gatos", JSON.stringify(gatos))
  }, [gatos])

  function criarGato(nome, sexo, cor, peso, castrado, juncao, data) {
    const novoGato = {
      id: gatos.length + 1,
      nome,
      sexo,
      cor,
      peso,
      castrado,
      juncao,
      data,
    }

    setGatos([...gatos, novoGato])
  }

  function resetarGatos() {
    setGatos([])
  }
  
  return <>
    <Form criarGato={criarGato} resetarGatos={resetarGatos} />
    <div className="container">
      <Lista item={gatos} categoria="Meus Gatos" />
    </div>
  </>
  
}

export default App
