Hello Zeniark Team,

So for the documentation of the "Quiz app".

Just use "npm run dev" to run the local host.
http://localhost:3000

Data for the Questions:
http://localhost:3000/api/questions

Vercel Link (Published it on my personal vercel account for checking purposes):
https://web-app-navy-rho.vercel.app

Tech stack:
-  Next.js (https://nextjs.org/docs/app/getting-started/installation)
-  Tailwind (https://tailwindcss.com/docs/installation/using-vite)
-  Next.js environment that supports API Routes.

Folders Functionality:
1. Inadd kulang po yung json file under data folder from root.
2. Just created types folder under src for the typescript of each objects.
3. Nag add lang po ako ulit ng hooks folder para sa "useQuiz.ts" nandito po mga functionality kopo to manipulate data functionality for questions, steps and fetching process.
   - So basically eto po yung folder to sa pag change and fetch ng value po.
4. For lib folder naman po is fetching po ng quiz questions galing po sa endpoint ng array objects.
5. for pages/api/questions.ts eto lang po yung API route handler ko to show the json file po for my local.
6. Components kopo is "Steps" file lang po para sa Quiz app.
7. Just compile it po sa index.tsx for rendering process on Home localhost po.

You just need to install this library incase of error on running it.
@heroicons/react/24/solid

Note/s:
1. Dina po ako gumawa ng Tailwind custom Global classes po dahil dynamic naman po yung mga data para ma shorten kunalang din po time ng development.

2. Sorry po dikuna nagawa yung sa "Node.js" server or mag "Express" po sana ko sa pag render ng data.
     - Kakauwi ko lang po kase galing bulacan and may lakad po ako bukas baka po di ako umabot sa oras kung magset papo ako ng Server side data.
3. Diko narin po na apply responsive for tailwind like adding the breakpoints for sm, md, lg and xl.
