import React from 'react'
import { Route, Routes } from 'react-router'

import { AppLayout } from '../layouts/AppLayout'
import { Flexbox } from '../modules/flexbox/Flexbox'
import { Puzzle } from '../modules/horse-puzzle/Puzzle'
import { Journal } from '../modules/journal/Journal'
import { DomExercise } from '../modules/latin-phrases/DomExercise'
import { Train } from '../modules/train/Train'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="ex1" element={<Journal />} />
        <Route path="ex2" element={<Train />} />
        <Route path="ex3" element={<Flexbox />} />
        <Route path="ex4" element={<DomExercise />} />
        <Route path="ex5" element={<Puzzle />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
