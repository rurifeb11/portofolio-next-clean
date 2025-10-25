// pages/api/projects.js
export default function handler(req, res) {
  const projects = [
    { id: 1, title: 'Proyek A', description: 'Deskripsi singkat Proyek A', url: '#' },
    { id: 2, title: 'Proyek B', description: 'Deskripsi singkat Proyek B', url: '#' }
  ]
  res.status(200).json(projects)
}
