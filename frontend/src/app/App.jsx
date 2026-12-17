// App shell: add global providers (auth, query client) around the router here.
import { RouterProvider } from 'react-router'
import { router } from '@/app/router'

export default function App() {
  return <RouterProvider router={router} />
}
