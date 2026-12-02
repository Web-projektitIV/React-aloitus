import axios from 'axios'
import url from './constants.js'
import { useState } from 'react'
import { globaalimuuttuja } from './App.jsx'

const Note = ({ note }) => {
  console.log('Note renderöityy', note)
  return (
    <li>{note.content}</li>
  )
}

const Alert = ({ message, onClose }) => {
  console.log('Alert renderöityy', message)
  return (
    <dialog open onClose={onClose} style={{color: 'red'}}>
      {message}
      <form method="dialog">
        <button type="submit">Sulje</button>
      </form>
    </dialog>
  )
}

export const Notes = ({ notes, setNotes }) => {
  console.log('Notes renderöityy', notes)
  console.log('Globaali muuttuja: ', globaalimuuttuja)
  const [alertMessage, setAlertMessage] = useState('')
  console.log('Notes:', notes)

  const addNote = (event) => {
    event.preventDefault()
    console.log('button clicked', event.target)
    const newNote = new FormData(event.currentTarget).get('content')
    if (notes.some(note => note.content === newNote)) {
      setAlertMessage('Tämä muistiinpano on jo listassa.')
      return
    }
    setAlertMessage('')
    const noteObject = {
      content: newNote,
      important: Math.random() > 0.5,
      id: String(notes.length + 1),
    }
    const form = event.currentTarget
    axios.post(url, noteObject).then(response => {
      console.log('response.data', response.data)
      setNotes(notes.concat(noteObject))
      form.reset()
    })
  
  }

  return (
    <div>
      <h1>Notes</h1>
      {alertMessage && (
        <Alert
          message={alertMessage}
          onClose={() => setAlertMessage('')}
        />
      )}
      <ol>
        {notes.map(note => 
          <Note key={note.id} note={note.content ? note : {content: 'Ei sisältöä'}} />
        )}
      </ol>

      <form onSubmit={addNote}>
        <div className="input-group">
        <label htmlFor="content">New note</label>
        <input 
          name="content"
          className="form-control"
          placeholder="Enter new note..." 
          /* Tässä luodaan hallitsematon komponentti, 
             joten ei tarvita value ja onChange -propsia 
          onChange={handleNoteChange}
          value={newNote}*/
          />
        </div>
        <div className="button-group">
        <button type="submit">save</button>
        </div>
      </form>   
    </div>
  )
}