import axios from 'axios'
import url from './constants.js'
import { useState,useEffect } from 'react'
import './App.css'
import Counter from './Counter.jsx'
import { Notes } from './Notes.jsx'
const kokoNimi = {etuNimi: 'Pekka', sukuNimi: 'Pouta'}
const {etuNimi, sukuNimi} = kokoNimi; 
let globaalimuuttuja = 'Tämä on globaali muuttuja'

/*let notes = [
  {
    id: 1,
    content: 'HTML on helppoa',
    important: true
  },
  {
    id: 2,
    content: 'Selain pystyy suorittamaan vain javascriptiä',
    important: false
  },
  {
    id: 3,
    content: 'HTTP-protokollan tärkeimmät metodit ovat GET ja POST',
    important: true
  }
]*/

function Hello( {etunimi, sukunimi} ) {
  return (
      <h1>Hello {etunimi} {sukunimi}!</h1>
    )
}

export function Footer() {
  return (
    <footer>
      <p>Copyright 2026</p>
    </footer>
  )
}

export default function App() {
  console.log('App renderöityy')
  console.log('Globaali muuttuja: ', globaalimuuttuja)
  const [notes, setNotes] = useState([])

  useEffect(() => {
    console.log('useEffect')
    axios.get(url).then(response => {
      console.log('response.data', response.data)
      //notes = response.data
      setNotes(response.data)
    })
  }, [])


  console.log('notes:', notes)
  return (
    <>
    <Hello etunimi={etuNimi} sukunimi={sukuNimi} />
    <Counter />
    <Notes notes={notes} setNotes={setNotes} />
    <Footer />
    </>
  )
}

export { Hello, globaalimuuttuja, url }
