function Item({nombre}){
    return(
        <>
            <li>{nombre}<span id="iconos"><i id="editar">✏️</i><i id="borrar">🗑️</i></span></li>
        </>
    )
}
export default Item;