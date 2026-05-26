import { Link } from 'react-router-dom'

function TaskCard({ task }) {
  return (
    <Link to={`/task/${task.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        margin: '10px',
        backgroundColor: '#f9f9f9',
        cursor: 'pointer'
      }}>
        <h2>{task.titre}</h2>
        <p>{task.description}</p>
        <span style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '4px 10px',
          borderRadius: '12px'
        }}>
          {task.statut}
        </span>
      </div>
    </Link>
  )
}

export default TaskCard