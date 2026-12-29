/** URL of a file in public/. The site sits at / on Vercel and in a subfolder on GitHub Pages. */
export const asset = (path) => import.meta.env.BASE_URL + path

export const RESUME_URL = asset('Shahid_Bahadur_Resume.pdf')
