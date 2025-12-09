export default function Contact() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '2rem' }}>
      <h1>Contact</h1>
      <p>Send an email to <a href="mailto:kamzy@example.com">kamzy@example.com</a> or reach out on LinkedIn.</p>
      <form action="https://formspree.io/f/xnqkyjbl" method="POST" style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" rows={5} required />
        <button type="submit">Send</button>
      </form>
    </main>
  )
}