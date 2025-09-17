import { useState } from "react";

function Form({ criarGato, resetarGatos }) {
  const [nome, setNome] = useState("");
  const [cor, setCor] = useState("");
  const [peso, setPeso] = useState("");

  return (
    <form>
      <input
        type="text"
        id="nome"
        placeholder="Nome do gato"
        value={nome}
        onChange={(event) => {
          setNome(event.target.value);
        }}
      />

      <select
        id="cor"
        value={cor}
        onChange={(event) => {
        setCor(event.target.value);
        }}
      >
        <option value="Cor do gato" selected disabled>
          Cor do gato
        </option>
        <optgroup label="Cores">
          <option value="Branco">Branco</option>
          <option value="Preto">Preto</option>
          <option value="Cinza">Cinza</option>
          <option value="Marrom">Marrom</option>
        </optgroup>
        <optgroup label="Bicolores">
          <option value="Branco e preto">Branco e preto</option>
          <option value="Branco e cinza">Branco e cinza</option>
          <option value="Branco e marrom">Branco e marrom</option>
          <option value="Branco e laranja">Branco e laranja</option>
          <option value="Branco e bege">Branco e bege</option>
          <option value="Siamês">Siamês</option>
        </optgroup>
        <optgroup label="Rajados">
          <option value="Cinza rajado">Cinza rajado</option>
          <option value="Bege rajado">Bege rajado</option>
          <option value="Marrom rajado">Marrom rajado</option>
          <option value="Preto rajado">Preto rajado</option>
          <option value="Laranja rajado">Laranja rajado</option>
          <option value="Siamês rajado">Siamês rajado</option>
        </optgroup>
        <optgroup label="Tricolores">
          <option value="Branco, preto e laranja">
            Branco, preto e laranja
          </option>
        </optgroup>
      </select>

      <input
        type="number"
        id="peso"
        placeholder="Peso do gato"
        min="1"
        value={peso}
        onChange={(event) => {
          setPeso(event.target.value);
        }}
      />

      <button
        onClick={() => {
          if (!nome.trim() || !cor.trim() || !peso.trim()) {
            return alert("Preencha todos os campos.");
          }

          criarGato(nome, cor, peso);
          setNome("");
          setCor("");
          setPeso("");
        }}
      >
        Cadastrar
      </button>

      <button
        onClick={() => {
          resetarGatos();
        }}
      >
        Resetar
      </button>
    </form>
  );
}

export default Form;
