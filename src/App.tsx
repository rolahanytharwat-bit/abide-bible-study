import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Onboarding } from '@/components/Onboarding'
import { Dashboard } from '@/pages/Dashboard'
import { Reader } from '@/pages/Reader'
import { Plans } from '@/pages/Plans'
import { Studies } from '@/pages/Studies'
import { StudyWorkspace } from '@/pages/StudyWorkspace'
import { GuidedStudy } from '@/pages/GuidedStudy'
import { Quiet } from '@/pages/Quiet'
import { Journal } from '@/pages/Journal'
import { Prayer } from '@/pages/Prayer'
import { LibraryPage } from '@/pages/Library'
import { Words } from '@/pages/Words'
import { Academy } from '@/pages/Academy'
import { LessonPage } from '@/pages/Lesson'
import { Ministry } from '@/pages/Ministry'
import { TeachingEditor } from '@/pages/TeachingEditor'
import { Assistant } from '@/pages/Assistant'
import { Progress } from '@/pages/Progress'
import { SearchPage } from '@/pages/Search'
import { SettingsPage } from '@/pages/Settings'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <>
      <Onboarding />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="read" element={<Reader />} />
          <Route path="plans" element={<Plans />} />
          <Route path="study" element={<Studies />} />
          <Route path="study/new" element={<StudyWorkspace />} />
          <Route path="study/guide/:sessionId" element={<GuidedStudy />} />
          <Route path="study/:id" element={<StudyWorkspace />} />
          <Route path="quiet" element={<Quiet />} />
          <Route path="journal" element={<Journal />} />
          <Route path="prayer" element={<Prayer />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="words" element={<Words />} />
          <Route path="academy" element={<Academy />} />
          <Route path="academy/:courseId" element={<Academy />} />
          <Route path="academy/:courseId/:lessonId" element={<LessonPage />} />
          <Route path="ministry" element={<Ministry />} />
          <Route path="ministry/:id" element={<TeachingEditor />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="progress" element={<Progress />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
