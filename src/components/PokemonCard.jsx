export default function PokemonCard(props) {
  

  return (
    <div className="pokemon" data-id={(props.id)}>
      <h2 className="mon-name">{props.name}</h2>
      <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${props.id}.png`} className="mon-image" />
    </div>
  )
}