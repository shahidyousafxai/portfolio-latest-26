import { experience } from '../data/experience'
import { projects } from '../data/projects'

// The same technology is spelled differently in the skills list and the project tags.
const aliases = {
  'WebSockets (Socket.io)': ['Socket.io'],
  'Material UI': ['MUI'],
}

/** Projects and jobs whose tech tags include this skill. Empty when nothing on the site backs it. */
export function proofFor(skill) {
  const names = [skill, ...(aliases[skill] ?? [])]
  const uses = ({ tech }) => tech.some((t) => names.includes(t))
  return {
    projects: projects.filter(uses),
    jobs: experience.filter(uses),
  }
}
