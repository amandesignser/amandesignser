import { projects } from '../../data/projects.js'

function Projects() {
  return (
    <section className="py-8">
      <h1 className="m-0 mb-4 text-[2rem] font-bold">Projects</h1>
      {projects.length === 0 ? (
        <p className="text-text-muted">No projects added yet.</p>
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0">
          {projects.map((project) => (
            <li key={project.id ?? project.title}>{project.title}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Projects
