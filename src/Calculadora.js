import { useState } from "react";
import Calculadora2 from "./Calculadora2";
import "./App.css";

const Calculadora = () => {
  const [numero, setNumero] = useState(""); // número que se está digitando
  const [primerNumero, setPrimerNumero] = useState(null); // almacena el primero
  const [operacion, setOperacion] = useState(""); // operación seleccionada
  const [resultado, setResultado] = useState(null);

  // función para ir armando el número
  const agregarNumero = (n) => {
    setNumero(numero + n.toString());
  };

  // elegir operación
  const elegirOperacion = (op) => {
    if (numero === "") return;
    setPrimerNumero(Number(numero)); // guardo el primero
    setOperacion(op);
    setNumero(""); // limpio para recibir el segundo
  };

  // calcular resultado
  const calcular = () => {
    if (primerNumero === null || numero === "") return;

    const segundoNumero = Number(numero);
    let res = 0;

    switch (operacion) {
      case "+":
        res = primerNumero + segundoNumero;
        break;
      case "-":
        res = primerNumero - segundoNumero;
        break;
      case "*":
        res = primerNumero * segundoNumero;
        break;
      case "/":
        res =
          segundoNumero === 0
            ? "Error: división por 0"
            : primerNumero / segundoNumero;
        break;
      default:
        return;
    }

    setResultado(res);
    setNumero(res.toString()); // mostrar el resultado como número actual
    setPrimerNumero(null);
    setOperacion("");
  };

  const clear = () => {
    setNumero("");
    setPrimerNumero(null);
    setOperacion("");
    setResultado(null);
  };

  return (
    <div>
      <h2>Calculadora</h2>
      <p>
        {primerNumero !== null ? primerNumero : ""} {operacion} {numero}
      </p>
      <p>Resultado: {resultado !== null ? resultado : ""}</p>

      <div>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
          <button key={n} onClick={() => agregarNumero(n)}>
            {n}
          </button>
        ))}
      </div>

      <div>
        {["+", "-", "*", "/"].map((o) => (
          <button key={o} onClick={() => elegirOperacion(o)}>
            {o}
          </button>
        ))}
      </div>

      <br />
      <Calculadora2 onClick={clear}>CA</Calculadora2>
      <button onClick={calcular}>=</button>
    </div>
  );
};

export default Calculadora;
