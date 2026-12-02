import axios from 'axios'
import url from './constants.js'
import { useState,useEffect } from 'react'
//import { globaalimuuttuja } from './App.jsx'

const fetchNotes = async () => {
  const response = await axios.get(url)
  return response.data
}

const Note = ({ note }) => {
  //console.log('Note renderöityy', note)
  return (
    <li>{note.content}</li>
  )
}

const Alert = ({ message, onClose }) => {
  //console.log('Alert renderöityy', message)
  return (
    <dialog open onClose={onClose} style={{color: 'red'}}>
      {message}
      <form method="dialog">
        <button type="submit">Sulje</button>
      </form>
    </dialog>
  )
}

export const Notes = () => {
  const [alertMessage, setAlertMessage] = useState('')
  const [notes, setNotes] = useState([])
  console.log('Notes renderöityy', notes)

  useEffect(() => {
    console.log('useEffect')
    fetchNotes()
      .then(setNotes)
      .catch(error => {
        console.error('Muistiinpanojen lataaminen epäonnistui', error)
        setAlertMessage('Muistiinpanojen lataaminen palvelimelta epäonnistui.')
      })
  }, [])



  const addNote = async (event) => {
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
    }
    const form = event.currentTarget
    try {
      await axios.post(url, noteObject)
      } 
    catch (error) {
      console.error('Muistiinpanon tallennus epäonnistui', error)
      setAlertMessage('Muistiinpanon tallennus palvelimelle epäonnistui.')
      return
    }
    form.reset()
    try {
      setNotes(await fetchNotes())
      } 
    catch (error) {
      console.error('Muistiinpanolistan päivitys epäonnistui', error)
      setAlertMessage('Muistiinpano tallennettiin, mutta listan päivitys epäonnistui.')
    }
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