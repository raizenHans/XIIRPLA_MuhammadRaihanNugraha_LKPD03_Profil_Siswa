import { useState, useEffect } from 'react'
import heroImg from './assets/117366.jpg.jpeg'
import './App.css'

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  const student = {
    name: 'Muhammad Raihan Nugraha',
    class: 'XII RPL A',
    major: 'Rekayasa Perangkat Lunak',
    school: 'SMKN 1 CIMAHI',
    dream: "Informatic's Lecture dan IT Consultant",
    hobby: 'Ngoding, Membaca, Mendengarkan musik, Story Telling',
    extra: 'Suka belajar teknologi baru dan berkolaborasi dalam tim.',
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <h1>Profil Siswa</h1>
        <p className="subtitle">Informasi Data Diri Siswa</p>
        <div className="datetime">
          <span className="date">
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            {formatDate(currentTime)}
          </span>
          <span className="clock">
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {formatTime(currentTime)}
          </span>
        </div>
      </header>

      <main className="profile-main">
        <div className="profile-card">
          <div className="profile-image">
            <img src={heroImg} alt="Foto Profil Siswa" />
          </div>
          <div className="profile-info">
            <h2>{student.name}</h2>
            <ul className="info-list">
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
                <span>
                  <strong>Kelas:</strong> {student.class}
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect
                    x="2"
                    y="3"
                    width="20"
                    height="14"
                    rx="2"
                    ry="2"
                  ></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
                <span>
                  <strong>Jurusan:</strong> {student.major}
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>
                  <strong>Sekolah:</strong> {student.school}
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>
                  <strong>Cita-cita:</strong> {student.dream}
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
                <span>
                  <strong>Hobi:</strong> {student.hobby}
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                <span>
                  <strong>Catatan:</strong> {student.extra}
                </span>
              </li>
            </ul>
            <button type="button" className="contact-button">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Hubungi Saya
            </button>
          </div>
        </div>
      </main>

      <footer className="profile-footer">
        <p>
          &copy; {currentTime.getFullYear()} Profil Siswa. Dibuat dengan React + Vite, By Muhammad Raihan Nuguraha - XII RPL A.
        </p>
      </footer>
    </div>
  )
}

export default App
