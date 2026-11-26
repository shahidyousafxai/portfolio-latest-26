import { Briefcase, CodeXml, GraduationCap, HeartHandshake, Layers, Monitor, School } from 'lucide-react'

export const degree = {
  title: 'Bachelor of Science in Software Engineering',
  short: 'BS Software Engineering',
  institution: 'University of Science & Technology Bannu',
  location: 'Bannu, Pakistan',
  start: 'Oct 2017',
  end: 'Mar 2022',
}

// Milestones on the learning path, from the resume's dates.
export const milestones = [
  { icon: School, date: 'Oct 2017', title: 'Started BS Software Engineering', note: 'UST Bannu' },
  { icon: HeartHandshake, date: 'Jul 2021', title: 'Mentor at DevNation', note: 'Guiding others while still studying' },
  { icon: Briefcase, date: 'Jan 2022', title: 'Joined BITLogix', note: 'First engineering role, before graduating' },
  { icon: GraduationCap, date: 'Mar 2022', title: 'Graduated', note: 'BS Software Engineering' },
]

export const certifications = [
  { icon: Layers, name: 'MERN Stack Web Development Fellowship', issuer: 'Jadu Jobs', kind: 'Fellowship' },
  { icon: CodeXml, name: 'Web Developer Bootcamp', issuer: 'Udemy', kind: 'Bootcamp' },
  { icon: Monitor, name: 'Frontend Web Development', issuer: 'Udemy', kind: 'Course' },
]
