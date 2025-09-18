import { useState } from "react";

function Form({ criarGato, resetarGatos }) {
  const [nome, setNome] = useState("");
  const [cor, setCor] = useState("");
  const [peso, setPeso] = useState("");
  const [sexo, setSexo] = useState("");
  const [castrado, setCastrado] = useState(false);
  const [juncao, setJuncao] = useState("");
  const [data, setData] = useState("");

  return (
    <form>
      <input
        type="text"
        id="nome"
        placeholder="Nome"
        value={nome}
        onChange={(event) => {
          setNome(event.target.value);
        }}
      />

      <select
        id="sexo"
        value={sexo}
        onChange={(event) => setSexo(event.target.value)}
      >
        <option value="" selected disabled>
          Sexo
        </option>
        <option value="Macho">Macho</option>
        <option value="Fêmea">Fêmea</option>
      </select>

      <select
        id="cor"
        value={cor}
        onChange={(event) => {
          setCor(event.target.value);
        }}
      >
        <option value="" selected disabled>
          Cor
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
        placeholder="Peso (em kg)"
        min="1"
        value={peso}
        onChange={(event) => {
          setPeso(event.target.value);
        }}
      />

      <div className="input-box">
        <label htmlFor="castrado">Castrado(a)?</label>
        <input
          type="checkbox"
          id="castrado"
          value={castrado}
          onChange={(event) => {
            setCastrado(event.target.value);
          }}
        />
      </div>

      <div className="input-box double">
        <div className="input-box">
          <p>Como ele(a) se juntou à família?</p>
          <select
            id="juncao"
            value={juncao}
            onChange={(event) => {
              setJuncao(event.target.value);
            }}
          >
            <option value="" selected disabled>
              Como ele(a) surgiu?
            </option>
            <option value="Nascimento">Nasceu</option>
            <option value="Adoção">Adotado(a)</option>
            <option value="Aparição">Apareceu</option>
          </select>
        </div>

        <div className="input">
          <label htmlFor="data">E quando foi?</label>
          <input
            type="date"
            id="data"
            value={data}
            onChange={(event) => {
              setData(event.target.value);
            }}
          />
        </div>
      </div>

      <button
        onClick={(event) => {
          if (
            !nome.trim() ||
            !sexo.trim() ||
            !cor.trim() ||
            !peso.trim() ||
            !data.trim() ||
            !juncao.trim()
          ) {
            event.preventDefault();
            return alert("Preencha todos os campos.");
          }

          criarGato(nome, sexo, cor, peso, castrado, juncao, data);
          setNome("");
          setSexo("");
          setCor("");
          setPeso("");
          setCastrado("");
          setJuncao("");
          setData("");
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
