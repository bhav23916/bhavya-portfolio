# My Portfolio

Hi! This is my personal portfolio website. It shows my experience, the projects I've built, my education and the skills I have.

I made it with **Next.js**, **React** and **TypeScript**.

## How to run it on your computer

1. Install the packages:

   ```bash
   npm install
   ```

2. Start the site:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Where things are

- `app/page.tsx` – the main page, it puts all the sections together
- `app/components/` – one file for each section (header, experience, projects, education, skills)
- `app/globals.css` – all the styles
- `public/Bhavya_Sharma_Resume.pdf` – my resume, the "Resume (PDF)" button at the top opens this
- `resume/resume.html` – the source of the resume. Open it in Chrome/Edge and print to PDF to make a new one

To change any text, like adding a new project or skill, just open the matching file in `app/components/` and edit the list at the top.

## Putting it online (Vercel)

1. Push this folder to a new GitHub repo.
2. On [vercel.com](https://vercel.com), click **Add New → Project** and import that repo.
3. Vercel detects Next.js by itself, so just click **Deploy**.

After that, every push to the repo updates the live site.

## Contact

- Email: bhav23916@gmail.com
- GitHub: [bhav23916](https://github.com/bhav23916)
