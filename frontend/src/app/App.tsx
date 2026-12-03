import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import queryClient from '@/shared/lib/queryClient'
import { CrisisResourcesModal } from '@/features/crisis'
import { AppRoutes } from './router'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <CrisisResourcesModal />
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
