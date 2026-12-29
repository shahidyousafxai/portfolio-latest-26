import { certifications, degree } from '../data/education'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { skillGroups, spokenLanguages } from '../data/skills'
import { socials } from '../data/socials'
import { proofFor } from './proof'

/*
 * The brain of the portfolio guide (components/Guide.jsx). No AI and no server: a question is
 * matched to a topic, and the answer is put together from the same data files the page uses.
 * PERSONAL holds what Shahid answered himself. For anything else, the guide says it doesn't know.
 */

export const GUIDE_NAME = 'Pixel'

const social = (label) => socials.find((s) => s.label === label)
const list = (items) => new Intl.ListFormat('en', { type: 'conjunction' }).format(items)
const go = (label, href) => ({ label, href })

const RESUME = { label: 'Download resume', href: '/Shahid_Bahadur_Resume.pdf', download: 'Shahid_Bahadur_Resume.pdf' }
const CONTACT = go('Go to contact', '#contact')
const WHATSAPP = go('WhatsApp', social('WhatsApp').href)

const current = experience.find((job) => job.end === null)
const featured = projects.find((p) => p.featured) ?? projects[0]
const shortName = (job) => job.company.replace(' (Pvt) Ltd.', '')
const metric = (label) => current.metrics.find((m) => m.label === label).value

// How visitors write each skill. Longer names come first, so "react native" isn't read as "react".
const SKILLS = [
  ['React Native', /\breact[\s-]?native\b|\brn\b/],
  ['React Query', /\b(react|tanstack)[\s-]?query\b/],
  ['React.js', /\breact(\.?js)?\b/],
  ['Next.js', /\bnext\.?\s?js\b/],
  ['Node.js', /\bnode(\.?\s?js)?\b/],
  ['Express.js', /\bexpress(\.?\s?js)?\b/],
  ['Mongoose', /\bmongoose\b/],
  ['MongoDB', /\bmongo(\s?db)?\b|\bdatabases?\b/],
  ['TypeScript', /\btypescript\b|\bts\b/],
  ['JavaScript (ES6+)', /\b(javascript|js|es6)\b/],
  ['GraphQL', /\bgraph\s?ql\b/],
  ['WebSockets (Socket.io)', /\b(web\s?)?sockets?(\.io)?\b|\breal[\s-]?time\b/],
  ['REST APIs', /\brest(ful)?\s?apis?\b|\bapis?\b|\bback[\s-]?end\b/],
  ['Redux Toolkit', /\bredux(\s?toolkit)?\b/],
  ['Zustand', /\bzustand\b/],
  ['Tailwind CSS', /\btailwind(\s?css)?\b/],
  ['Material UI', /\bmaterial[\s-]?ui\b|\bmui\b/],
  ['Bootstrap', /\bbootstrap\b/],
  ['JWT Auth', /\bjwt\b|\bauth(entication)?\b/],
  ['Git', /\bgit\b/],
  ['Agile/Scrum', /\b(agile|scrum|jira)\b/],
  ['Code Review', /\bcode reviews?\b/],
  ['App Store / Play Releases', /\b(app|play) ?store\b/],
]

// Common asks that the site does not list. Saying so beats guessing.
const NOT_LISTED = [
  ['Python', /\bpython\b/],
  ['Django', /\bdjango\b/],
  ['Java', /\bjava\b/],
  ['PHP', /\bphp\b/],
  ['Laravel', /\blaravel\b/],
  ['Vue', /\bvue(\.?js)?\b/],
  ['Angular', /\bangular(\.?js)?\b/],
  ['NestJS', /\bnest\.?js\b/],
  ['Flutter', /\bflutter\b/],
  ['Swift', /\bswift\b/],
  ['Kotlin', /\bkotlin\b/],
  ['Go', /\bgolang\b/],
  ['Rust', /\brust\b/],
  ['Ruby on Rails', /\b(ruby|rails)\b/],
  ['C#', /\bc#/],
  ['.NET', /\.net\b/],
  ['C++', /\bc\+\+/],
  ['PostgreSQL', /\bpostgres(ql)?\b/],
  ['MySQL', /\bmysql\b/],
  ['SQL', /\bsql\b/],
  ['Firebase', /\bfirebase\b/],
  ['AWS', /\baws\b/],
  ['Azure', /\bazure\b/],
  ['Docker', /\bdocker\b/],
  ['Kubernetes', /\b(kubernetes|k8s)\b/],
  ['CI/CD', /\bci\s?\/?\s?cd\b/],
  ['Figma', /\bfigma\b/],
  ['WordPress', /\bwordpress\b/],
  ['Shopify', /\bshopify\b/],
  ['Machine learning', /\bmachine learning\b|\bml\b/],
]

// Years with each skill, from Shahid.
const SKILL_YEARS = { 'React.js': 5, 'React Native': 3, 'Next.js': 2, 'Node.js': 2, TypeScript: 2 }

/** Names found in the question. Each match is cut out, so it can't count twice. */
function find(table, question) {
  let rest = question
  const found = []
  for (const [name, pattern] of table) {
    if (!pattern.test(rest)) continue
    found.push(name)
    rest = rest.replace(new RegExp(pattern, 'g'), ' ')
  }
  return found
}

function usedOn(skill) {
  const proof = proofFor(skill)
  return [
    proof.projects.length && `on ${list(proof.projects.map((p) => p.title))}`,
    proof.jobs.length && `at ${list(proof.jobs.map(shortName))}`,
  ].filter(Boolean)
}

function aboutSkills(known, unknown, question) {
  const parts = []
  if (known.length === 1) {
    const places = usedOn(known[0])
    parts.push(
      places.length
        ? `Yes. Shahid has used ${known[0]} ${places.join(', and ')}.`
        : `Yes, ${known[0]} is on Shahid's skills list.`,
    )
  } else if (known.length > 1) {
    parts.push(`Yes. ${list(known)} are ${known.length === 2 ? 'both' : 'all'} on Shahid's skills list.`)
  }
  if (known.length && /\bhow (long|many years)\b|\byears\b/.test(question)) {
    const timed = known.filter((name) => SKILL_YEARS[name])
    parts.push(
      timed.length
        ? `Experience: ${list(timed.map((name) => `${SKILL_YEARS[name]} years with ${name}`))}.`
        : "I don't have the years for that one, but he has nearly 5 years of experience overall.",
    )
  }
  if (unknown.length) {
    parts.push(
      `${list(unknown)} ${unknown.length > 1 ? "aren't" : "isn't"} listed on this site, so I can't confirm ${unknown.length > 1 ? 'them' : 'it'}.` +
        (known.length ? '' : " Shahid's main stack is MongoDB, Express.js, React.js and Node.js, plus Next.js and React Native."),
    )
  }
  return { text: parts.join(' '), links: [known.length ? go('See the skills', '#skills') : CONTACT] }
}

const aboutProject = (p) => ({
  text: `${p.title} (${p.category}). ${p.summary}${p === featured ? ' He built it from scratch and managed the client.' : ''}`,
  links: [go('See the projects', '#projects')],
})

const year = (ym) => ym.slice(0, 4)
const aboutJob = (job) => ({
  text: `${job.role} at ${shortName(job)}, ${year(job.start)} to ${job.end ? year(job.end) : 'now'}. ${job.highlights[0].text}`,
  links: [go('See the experience', '#experience')],
})

const TOUR = [
  { href: '#skills', text: "First stop: skills. Tap an outlined skill and you'll see where Shahid has used it." },
  {
    href: '#experience',
    text: `Next: experience. At ${current.company}, Shahid was promoted from ${current.promotion[0]} to ${current.promotion[1]}.`,
  },
  { href: '#projects', text: `These are the projects. ${featured.title} is the featured one, with ${featured.stat.value} ${featured.stat.label}.` },
  { href: '#education', text: `Education: ${degree.short}, plus ${certifications.length} certificates.` },
  { href: '#contact', text: "Last stop: contact. Shahid can join immediately, so don't be shy." },
]

/** One stop of the tour. The link that leads to a stop carries its number in `tour`. */
export function tourStop(index) {
  const next = TOUR[index + 1]
  return {
    text: TOUR[index].text,
    links: next ? [{ label: `Next stop (${index + 2} of ${TOUR.length})`, href: next.href, tour: index + 1 }] : [WHATSAPP, RESUME],
  }
}

const unknown = {
  text: "I don't have an answer for that, and I'd rather not guess. Shahid can tell you directly.",
  links: [CONTACT, WHATSAPP],
}

const availability = () => ({
  text: 'Yes. Shahid has a 2-week notice period but can arrange to join immediately. He is open to roles in Lahore, Islamabad or remote, and to relocating.',
  links: [CONTACT, RESUME],
})

const intro = () => ({
  text: 'Shahid is a Senior Full-Stack (MERN) and React Native developer. He graduated in 2022 and has nearly 5 years of experience, mostly in React and React Native.',
  links: [go('See the experience', '#experience'), go('See the projects', '#projects')],
})

const proudest = () => ({
  text: `${featured.title}. He built it from scratch and managed the client himself. It now has ${featured.stat.value} ${featured.stat.label}.`,
  links: [go('See the projects', '#projects')],
})

// Shahid's own answers. Checked before project and company names, so "why leave Maqware?" lands here.
const PERSONAL = [
  [/\bnotice\b|\bjoin\w*\b.*\bimmediate|\bimmediate\w*\b.*\bjoin/, availability],
  [/\b(about|introduce|describe) (yourself|himself)\b/, intro],
  [/\bwhy\b.*\b(leav\w*|left|chang\w*|switch\w*|quit\w*|new (job|role|opportunit\w*)|looking|join us)\b|\breason for (leaving|change|changing)\b/, (question) =>
    experience.some((job) => job.end && question.includes(job.company.split(' ')[0].toLowerCase()))
      ? unknown
      : {
          text: 'He wants to advance his skills, especially in AI, and build financial stability.',
          links: [CONTACT],
        }],
  [/\b(salary|pay|ctc|package(?! manag)|compensation|rates?|charge)\b/, () => ({
    text: 'It depends on the position, and he is open to discussing it.',
    links: [CONTACT, WHATSAPP],
  })],
  [/\b(visa|sponsor\w*|work permit)\b/, () => ({
    text: 'Yes, he would need a visa to work outside Pakistan. He is open to relocating.',
    links: [CONTACT],
  })],
  [/\b(relocat\w*|abroad|overseas|move to)\b/, () => ({
    text: 'Yes. Shahid is open to relocating, both within Pakistan and abroad. He would need a visa to work outside Pakistan.',
    links: [CONTACT],
  })],
  [/\b(us|usa|uk|gulf|uae|dubai|saudi|europe\w*|american|british|est|pst|gmt)\b[\s\w,/]*\b(hours?|time\s?zones?|shifts?)\b|\b(night|evening) shifts?\b|\b(different|other) time\s?zones?\b|\boverlap\b/, () => ({
    text: 'Yes, he can work US, UK or Gulf hours.',
    links: [CONTACT],
  })],
  [/\bweak\w*\b/, () => ({
    text: "Micromanaged workplaces don't bring out his best. He works better when he can take ownership.",
  })],
  [/\b(goals?|future|ambitions?|long[\s-]?term|career plans?)\b|\bsee (yourself|himself|shahid)\b|\bin (the )?(next )?(\d|three|five|few|a few)\b.*\byears\b/, () => ({
    text: 'He sees himself working as a full-stack AI engineer who can build, automate and secure apps.',
  })],
  [/\bstrengths?\b|\bgood at\W*$/, () => ({
    text: 'Ownership, mentoring others at work, and finding solutions.',
    links: [go('See the experience', '#experience')],
  })],
  [/\bwhy\b.*\b(hire|choose|pick|shahid)\b|\bstand out\b/, () => ({
    text: `He takes ownership: he treats the work as his own responsibility and gives it his best. At ${current.company} that meant ${metric('Faster page loads')} faster pages and a ${metric('Smaller build size')} smaller build.`,
    links: [go('See the experience', '#experience'), RESUME],
  })],
  [/\bproud\w*\b/, proudest],
  [/\b(coding|technical|live|online|onsite|video) (test|interview|challenge|round|assessment|task)s?\b|\btake[\s-]?home\b|\bassessments?\b|\b(open to|available for|ready for) (an? )?interviews?\b/, () => ({
    text: 'Yes, he is open to coding tests and live interviews.',
    links: [CONTACT, WHATSAPP],
  })],
  [/\b(publish\w*|releas\w*|submit\w*|deploy\w*|upload\w*)\b.*\b(store|apps?)\b|\b(app|play) ?store\b/, () => ({
    text: 'Yes. Shahid has published apps to the App Store and Google Play himself.',
    links: [go('See the projects', '#projects')],
  })],
]

// Checked from top to bottom; the first match answers. Narrow topics sit above broad ones.
const TOPICS = [
  [/\b(who|what) are you\b|\byour name\b|\bare you (an? )?(bot|robot|human|real|ai|person)\b|\b(who|what)('s| is) pixel\b|^\W*pixel\W*$/, () => ({
    text: `I'm ${GUIDE_NAME}, a small guide for this portfolio. I'm not an AI: my answers come from this site and from Shahid himself.`,
  })],
  [/^\W*(hi|hello|hey|salam|salaam|aoa|assalam\S*)\b(\W+\w+){0,2}\W*$/, () => ({ text: "Hello! What would you like to know about Shahid?" })],
  [/\b(thanks?|thank you|thx|shukriya|bye|goodbye)\b/, () => ({ text: "You're welcome! If Shahid looks like a good fit, say hello.", links: [CONTACT] })],
  [/\btour\b|\bshow me around\b/, () => ({
    text: `Sure. It has ${TOUR.length} short stops.`,
    links: [{ label: 'Start the tour', href: TOUR[0].href, tour: 0 }],
  })],
  [/\b(age|how old|married|religion|gpa|cgpa|grades?|references?)\b/, () => unknown],
  [/\b(part[\s-]?time|contract\w*|freelanc\w*)\b/, () => ({
    text: 'Yes. Besides full-time roles, he takes freelance, contract and part-time work.',
    links: [CONTACT, WHATSAPP],
  })],
  [/\b(resume|résumé|cv)\b/, () => ({ text: "Here's Shahid's resume as a PDF.", links: [RESUME] })],
  [/\b(remote\w*|hybrid|on-?site|office|work from home|wfh)\b/, () => ({
    text: 'He is comfortable with all three: remote, hybrid or in the office.',
    links: [CONTACT],
  })],
  [/\b(availab\w*|notice|join\w*|immediate\w*|when can|open to|islamabad)\b/, availability],
  [/\blinked\s?in\b/, () => ({ text: "Here's Shahid's LinkedIn profile.", links: [go('LinkedIn', social('LinkedIn').href)] })],
  [/\bgit\s?hub\b|\bsource code\b/, () => ({ text: "Here's Shahid's GitHub.", links: [go('GitHub', social('GitHub').href)] })],
  [/\b(medium|blogs?|articles?)\b/, () => ({ text: 'Shahid writes on Medium.', links: [go('Medium', social('Medium').href)] })],
  [/\b(contact|e-?mail|phone|call|whats\s?app|reach|message|talk|interview)\b/, () => ({
    text: `Email ${social('Email').display}, or send a WhatsApp message to ${social('WhatsApp').display}. Any time during office hours works.`,
    links: [WHATSAPP, CONTACT],
  })],
  [/\b(ai|claude|copilot|chat\s?gpt|cursor|llms?)\b/, () => ({
    text: 'Yes, he uses AI tools in his work. He wants to grow into a full-stack AI engineer.',
  })],
  'skills',
  [/\b(mobile|ios|android)\b/, () => ({
    text: `Yes, with React Native. Shahid built mobile apps for ${list(proofFor('React Native').projects.map((p) => p.title))}.`,
    links: [go('See the projects', '#projects')],
  })],
  [/\b(best|favou?rite|top|biggest|featured|main)\b.*\b(projects?|work|apps?)\b/, proudest],
  [/\b(projects?|portfolio|products?|built|build|apps?)\b/, () => ({
    text: `Shahid has worked on ${list(projects.map((p) => p.title))}. Ask me about any of them.`,
    links: [go('See the projects', '#projects')],
  })],
  [/\b(clients?|mentor\w*|interns?|lead\w*|manage\w*|team)\b/, () => ({
    text: `At ${current.company}, Shahid mentored ${metric('Interns mentored')} interns for 1.5 years and handled client communication and sprint planning.`,
    links: [go('See the experience', '#experience')],
  })],
  [/\b(achievements?|impact|results?|performance|faster|numbers)\b/, () => ({
    text: `At ${current.company}: ${current.metrics.map((m) => `${m.label.toLowerCase()} (${m.value})`).join(', ')}.`,
    links: [go('See the experience', '#experience')],
  })],
  [/\b(certificat\w*|certified|courses?|bootcamps?)\b/, () => ({
    text: `Shahid has ${certifications.length}: ${list(certifications.map((c) => `${c.name} (${c.issuer})`))}.`,
    links: [go('See education', '#education')],
  })],
  [/\b(education|degree|universit\w*|study|studied|graduat\w*|qualification\w*|college)\b/, () => ({
    text: `${degree.title}, ${degree.institution}, ${degree.start} to ${degree.end}.`,
    links: [go('See education', '#education')],
  })],
  [/\b(programming|coding) languages?\b/, () => ask('main stack')],
  [/\b(english|urdu|pashto|languages?|speak|pte|ielts)\b/, () => ({
    text: `${spokenLanguages.map((l) => `${l.name}: ${l.level}`).join('. ')}. He also speaks Urdu and Pashto.`,
  })],
  [/\bfull[\s-]?stack\b/, intro],
  [/\b(stack|skills?|tech\w*|tools?|frameworks?|front[\s-]?end)\b/, () => ({
    text: `Mostly ${list(skillGroups.slice(0, 3).flatMap((g) => g.items.slice(0, 3)))}. The full list is in the skills section.`,
    links: [go('See the skills', '#skills')],
  })],
  [/\b(experience|years|work(ed|s|ing)?|jobs?|compan(y|ies)|career|current(ly)?|senior)\b/, () => ({
    text: `Shahid is ${current.role} at ${current.company}, with nearly 5 years of experience overall. Before that: ${list(experience.filter((j) => j !== current).map(shortName))}.`,
    links: [go('See the experience', '#experience')],
  })],
  [/\b(hire|hiring|full[\s-]?time|roles?|looking for|start)\b/, availability],
  [/\b(where|location|based|live|city|country|time\s?zone|lahore|pakistan)\b/, () => ({
    text: 'Shahid is based in Lahore, Pakistan (UTC+5), and is open to Lahore, Islamabad, remote or relocating.',
    links: [CONTACT],
  })],
  [/\b(who is|about|mern|full[\s-]?stack|developer|what does|what do|speciali\w*|introduc\w*|summary|background|shahid)\b/, intro],
]

export const GREETING = { text: `Hi, I'm ${GUIDE_NAME}. Want to know if Shahid fits your role? Ask me about his experience, projects or notice period, or tap a question below.` }

export const SHORTCUTS = ['Is Shahid available?', 'Best project', 'Main skills', 'Resume', 'Give me a tour']

/** Answers a question with `{ text, links? }`. */
export function ask(input) {
  const question = input.toLowerCase().replace(/[’‘]/g, "'").trim()

  const personal = PERSONAL.find(([pattern]) => pattern.test(question))
  if (personal) return personal[1](question)

  const project = projects.find((p) => question.replace(/\s/g, '').includes(p.title.toLowerCase()))
  if (project) return aboutProject(project)

  const job = experience.find((j) => question.includes(j.company.split(' ')[0].toLowerCase()))
  if (job) return aboutJob(job)

  for (const topic of TOPICS) {
    if (topic === 'skills') {
      const known = find(SKILLS, question)
      const missing = find(NOT_LISTED, question)
      if (known.length || missing.length) return aboutSkills(known, missing, question)
    } else if (topic[0].test(question)) {
      return topic[1]()
    }
  }
  return unknown
}
