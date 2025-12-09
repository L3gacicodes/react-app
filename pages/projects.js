import ProjectCard from '../components/ProjectCard'

export default function Projects({ projects }) {
  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem' }}>
      <h1>Projects</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </main>
  )
}

export async function getServerSideProps() {
  const projects = [
    {
      id: '1',
      title: 'Portfolio Website',
      description: 'Personal portfolio built with Next.js',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      url: 'https://example.com'
    },
    {
      id: '2',
      title: 'E-commerce UI',
      description: 'Responsive storefront with cart and checkout',
      image: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3',
      url: 'https://example.com'
    },
    {
      id: '3',
      title: 'Dashboard',
      description: 'Data dashboard with charts and filters',
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7',
      url: 'https://example.com'
    }
  ]

  return { props: { projects } }
}