import { useState } from 'react'
import {results} from '../data/pokeapi.co.json'
import PokemonCard from './PokemonCard.jsx'

export default function Main() {

  const [field, setField] = useState(results.slice())
  const pc = localStorage.getItem('pc')==null ? [] : localStorage.getItem('pc').split(',')
  
  function parseUrl(url) {
    return url.split('/').filter(Boolean).pop()
  }

  function addMons(pokemons){
  setField(prevField => [...prevField, ...pokemons.results])
  }

  function displayMons(){
  return (
    <div id="pokemons">
      {field.map(mon => (
        <PokemonCard key={parseUrl(mon.url)} id={parseUrl(mon.url)} name={mon.name} />
      ))}
    </div>
  )
  }
  
  async function loadMoreMons() {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/?limit=20&offset=${field.length}`)
    const json = await response.json()
    addMons(json)
  }

  return (
     <main>
      {displayMons()}

      <footer className="footer">
      <button id="more" onClick={loadMoreMons}>Load More</button>
    </footer>
    </main>
  )
}

