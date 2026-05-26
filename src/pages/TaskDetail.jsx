import { useParams, Link } from 'react-router-dom'

function TaskDetail() {
  const { id } = useParams()

  const donneesSauvegardees = localStorage.getItem('taskflow_data')
  const tasks = donneesSauvegardees ? JSON.parse(donneesSauvegardees) : []

  const task = tasks.find((t) => t.id === Number(id))

  if (!task) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        <h2>Tâche introuvable ❌</h2>
        <Link to="/">← Retour au tableau de bord</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>

      <Link to="/" style={{ color: '#007bff' }}>← Retour au tableau de bord</Link>

      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '30px',
        marginTop: '20px',
        backgroundColor: '#f9f9f9'
      }}>
        <h1>{task.titre}</h1>

        <p style={{ fontSize: '18px', marginTop: '20px' }}>
          <strong>Description :</strong><br />
          {task.description}
        </p>

        <p style={{ fontSize: '18px', marginTop: '20px' }}>
          <strong>Statut :</strong>{' '}
          <span style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '12px'
          }}>
            {task.statut}
          </span>
        </p>

        <p style={{ fontSize: '16px', marginTop: '20px', color: '#888' }}>
          <strong>ID de la tâche :</strong> {task.id}
        </p>
      </div>

    </div>
  )
}

export default TaskDetail