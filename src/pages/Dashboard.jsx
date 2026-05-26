import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import useLocalStorage from '../hooks/useLocalStorage'

function Dashboard() {
  const [tasks, setTasks] = useLocalStorage('taskflow_data', [
    {
      id: 1,
      titre: "Conception de l'ontologie",
      description: "Rédiger les axiomes de base du domaine.",
      statut: "A faire"
    },
    {
      id: 2,
      titre: "Développement de l'API",
      description: "Créer les endpoints REST du projet.",
      statut: "En cours"
    },
    {
      id: 3,
      titre: "Tests unitaires",
      description: "Écrire les tests pour chaque module.",
      statut: "Termine"
    }
  ])

  function handleAddTask(nouvelleTache) {
    setTasks([...tasks, nouvelleTache])
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Tableau de bord – TaskFlow</h1>
      <TaskForm onAddTask={handleAddTask} />
      <div>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default Dashboard