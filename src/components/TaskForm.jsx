import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [titre, setTitre] = useState('')
  const [description, setDescription] = useState('')
  const [statut, setStatut] = useState('A faire')

  function handleSubmit(e) {
    e.preventDefault()

    if (titre.trim() === '') return

    const nouvelleTache = {
      id: Date.now(),
      titre: titre,
      description: description,
      statut: statut
    }

    onAddTask(nouvelleTache)

    setTitre('')
    setDescription('')
    setStatut('A faire')
  }

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '20px',
      margin: '10px',
      backgroundColor: '#eef2ff'
    }}>
      <h2>Ajouter une tâche</h2>

      <div style={{ marginBottom: '10px' }}>
        <label>Titre :</label>
        <input
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          placeholder="Titre de la tâche"
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Description :</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description de la tâche"
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Statut :</label>
        <select
          value={statut}
          onChange={(e) => setStatut(e.target.value)}
          style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
        >
          <option value="A faire">A faire</option>
          <option value="En cours">En cours</option>
          <option value="Termine">Termine</option>
        </select>
      </div>

      <button
        onClick={handleSubmit}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        Ajouter la tâche
      </button>
    </div>
  )
}

export default TaskForm