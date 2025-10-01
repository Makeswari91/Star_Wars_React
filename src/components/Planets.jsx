export default function Planets({name, climate, diameter, terrain}) {
  return (
    <div className="card1">
      <h3>Name: {name}</h3>
      <h2>Climate: {climate}</h2>
      <h2>Diameter: {diameter}</h2>
      <h2>Terrain: {terrain}</h2>
    </div>
  );
}