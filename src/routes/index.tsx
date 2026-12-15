import { createFileRoute } from '@tanstack/react-router'
import LandingPage from '../pages/landing'

 

export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  return (
    <div>
       <LandingPage/>
    </div>
  )
}