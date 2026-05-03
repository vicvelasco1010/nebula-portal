import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Protected } from './components/Protected'
import { AuthProvider } from './context/AuthContext'
import { NebulaShell } from './layouts/NebulaShell'
import { ArcadePage } from './pages/ArcadePage'
import { Deck } from './pages/Deck'
import { LinksHub } from './pages/LinksHub'
import { LinkServicePage } from './pages/LinkServicePage'
import { LoginPage } from './pages/LoginPage'
import { MatchesPage } from './pages/MatchesPage'
import { NewsPage } from './pages/NewsPage'
import { NotesPage } from './pages/NotesPage'
import { RegisterPage } from './pages/RegisterPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<NebulaShell />}>
            <Route index element={<Deck />} />
            <Route
              path="matches"
              element={
                <Protected>
                  <MatchesPage />
                </Protected>
              }
            />
            <Route
              path="notes"
              element={
                <Protected>
                  <NotesPage />
                </Protected>
              }
            />
            <Route
              path="news"
              element={
                <Protected>
                  <NewsPage />
                </Protected>
              }
            />
            <Route
              path="arcade"
              element={
                <Protected>
                  <ArcadePage />
                </Protected>
              }
            />
            <Route
              path="links"
              element={
                <Protected>
                  <LinksHub />
                </Protected>
              }
            />
            <Route
              path="links/:id"
              element={
                <Protected>
                  <LinkServicePage />
                </Protected>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
