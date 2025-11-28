import Item from "./Item.jsx";
import BarraTexto from "./BarraTexto.jsx";
import { useState } from "react";
function ListaCompra() {
  const [listaCompra, setmiArray] = useState;
  const [contenidoInput, setContenidoInput] = useState;
  function pulsoBoton() {
    setmiArray([...listaCompra, contenidoInput]);
    setContenidoInput = "";
  }
  const secuenciaItems = listaCompra.map((elemento, index) => (
    <Item key={index} nombre={elemento} />
  ));
  return (
    <>
      <BarraTexto />
      <ul id="lista">{secuenciaItems}</ul>
    </>
  );
}
export default ListaCompra;
