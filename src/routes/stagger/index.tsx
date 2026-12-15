import { createFileRoute } from '@tanstack/react-router'
import Stagger from '../../pages/stagger'

export const Route = createFileRoute('/stagger/')({
  component: Stagger,
})

