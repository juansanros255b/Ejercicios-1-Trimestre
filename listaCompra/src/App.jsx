import { useState } from 'react'
import './App.css'
import Cabecera from "./Cabecera"
import ListaCompra from './listaCompra'

function App() {

  return (
    <>
      <div class="container">
      <Cabecera titulo={"Grocery Bud"} />
      <ListaCompra />
      <button id="borrar">Clear Items</button>
      </div>
    </>
  )
}

export default App
