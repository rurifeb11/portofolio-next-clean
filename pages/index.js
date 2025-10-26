// pages/index.js
import React, { useState, useEffect } from 'react'

export default function Home() {
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    // contoh fetch (silent failure allowed)
    async function load() {
      try {
        const res = await fetch('/api/projects')
        if (!res.ok) return setProjects([])
        const data = await res.json()
        setProjects(data)
      } catch (e) {
        setProjects([])
      }
    }
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setStatus('Mengirim...')
    const form = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const json = await res.json()
      if (res.ok) {
        setStatus('Pesan terkirim — terima kasih! ❤️')
        e.target.reset()
      } else {
        setStatus('Gagal mengirim: ' + (json.error || res.statusText))
      }
    } catch (err) {
      console.error(err)
      setStatus('Terjadi kesalahan saat mengirim.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <h1 className="title">Ruri Febriyanti</h1>
          <p className="tag">Web Developer • Creative Portfolio</p>
        </div>
      </header>

      <main className="container">
        <section className="about card">
          <h2>Tentang Saya</h2>
          <p>
            Halo! Saya seorang mahasiswa yang tertarik degan pengembangan web. Ini adalah portofolio sederhana yang menampilkan beberapa proyek perkuliahan yang berhubungan dengan pengembangan web.
          </p>
        </section>

        <section className="gallery card">
          <h2>Galeri</h2>
          <div className="photos">
            <div className="photo">
            <img src="/images/photo1.jpeg" alt="Foto proyek 1" />
              <p className="caption">Prototype Coffee Shop — Proyek perancangan prototype aplikasi.</p>
            </div>
            <div className="photo">
              <img src="/images/photo2.jpeg" alt="Foto proyek 2" />
              <p className="caption">Website Company Profile — Proyek yang dikerjakan untuk menerapkan teori Desain Web.</p>
            </div>
          </div>
        </section>

        <section className="contact card">
          <h2>Kontak</h2>
          <form onSubmit={handleSubmit} className="contact-form" aria-label="Form kontak">
            <label>
              <span>Nama</span>
              <input name="name" type="text" required />
            </label>

            <label>
              <span>Email</span>
              <input name="email" type="email" required />
            </label>

            <label>
              <span>Pesan</span>
              <textarea name="message" rows="5" required />
            </label>

            <div className="form-row">
              <button type="submit" disabled={sending}>
                {sending ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
              <div className="status" role="status" aria-live="polite">{status}</div>
            </div>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <small>© {new Date().getFullYear()} Ruri Febriyanti — Portofolio</small>
        </div>
      </footer>
    </div>
  )
}