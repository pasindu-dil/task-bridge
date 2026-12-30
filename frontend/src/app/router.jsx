import { createBrowserRouter } from 'react-router'

const page = (load) => ({ lazy: async () => ({ Component: (await load()).default }) })
export const router = createBrowserRouter([
  { path: '/login', ...page(() => import('@/pages/auth/LoginPage')) },
])