function Tarjeta({ titulo = "TÍTULO" }) {
  return (
    <div className="tarjeta">
      <div className="tarjeta-header">
        <p>COMPONENTE TRES</p>
      </div>
      <div className="tarjeta-body">
        <p>{titulo}</p>
      </div>
    </div>
  );
}

export default Tarjeta;
