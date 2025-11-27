export default function ProjectCard({ project }){
  return (
    <article className="card project-card">
      <img src={project.img} alt={project.title} />
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
    </article>
  )
}
