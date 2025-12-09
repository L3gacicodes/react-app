import Image from 'next/image'

export default function About() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem' }}>
      <h1>About</h1>
      <p>Passionate developer focused on building accessible and performant web apps.</p>
      <Image src="https://avatars.githubusercontent.com/u/583231" alt="Avatar" width={160} height={160} />
    </main>
  )
}