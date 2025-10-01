export default function Starship({name, model, manufacturer}) {
  return (
    <div className="card1">
      <h3>Name: {name}</h3>
      <h2>Model: {model}</h2>
      <h2>Manufacturer: {manufacturer}</h2>
    </div>
  );
}