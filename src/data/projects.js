export { projects } from './portfolio'
import { projects } from './portfolio'

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
