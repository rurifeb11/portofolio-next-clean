// pages/index.js
import { useEffect, useState } from 'react'

export default function Home() {
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/projects')
        const data = await res.json()
        setProjects(data)
      } catch (e) {
        setProjects([])
        console.error(e)
      }
    }
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('Mengirim...')
    const form = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const j = await res.json()
      if (res.ok) {
        setStatus('Pesan terkirim. Terima kasih!')
        e.target.reset()
      } else {
        setStatus('Gagal: ' + (j.error || res.statusText))
      }
    } catch (err) {
      setStatus('Terjadi error saat mengirim.')
      console.error(err)
    }
  }

  return (
    <>
      <header>
        <div className="container">
          <h1>Ruri Febriyanti's Portofolio</h1>
          <p>Web Developer / Mahasiswa</p>
        </div>
      </header>

      <main className="container">
        <section id="about">
          <h2>Tentang</h2>
          <p>Halo! Saya Ruri, ni contoh portofolio berbasis Next.js dengan REST API.</p>
        </section>

        <section id="projects">
          <h2>Proyek</h2>
          {projects.length === 0 ? <p>Memuat proyek...</p> : projects.map(p => (
            <article key={p.id} className="project">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.url && <a href={p.url} target="_blank" rel="noreferrer">Lihat</a>}
            </article>
          ))}
        </section>

        <section id="contact">
          <h2>Kontak</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Nama" required />
            <input name="email" type="email" placeholder="Email" required />
            <textarea name="message" placeholder="Pesan" required />
            <button type="submit">Kirim</button>
          </form>
          <p>{status}</p>
        </section>
      </main>
    </>
  )
}