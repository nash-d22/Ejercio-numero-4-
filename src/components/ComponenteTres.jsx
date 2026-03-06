import Tarjeta from "./Tarjeta";

function ComponenteTres() {
    const tarjetas = [
    { id: 1, titulo: "TÍTULO" },
    { id: 2, titulo: "TÍTULO" },
    { id: 3, titulo: "TÍTULO" },
    { id: 4, titulo: "TÍTULO" },
];

return (
    <div className="componente-tres-container">
        {tarjetas.map((tarjeta) => (
        <Tarjeta key={tarjeta.id} titulo={tarjeta.titulo} />
        ))}
    </div>
    );
}

export default ComponenteTres;
