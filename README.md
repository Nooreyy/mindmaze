# MindMaze

MindMaze is an online mystery and escape room platform. The player is a detective who searches crime scenes, collects clues, solves puzzles, questions suspects and names the culprit. The stories take place in Lahore, Pakistan.

**Live website:** https://mindmaze-livid.vercel.app/

## Screenshots

| Home | Dashboard |
| --- | --- |
| ![Home page](docs/screenshots/home.jpg) | ![Dashboard](docs/screenshots/dashboard.jpg) |

| Investigation | Manage clues |
| --- | --- |
| ![Chapter 1 crime scene](docs/screenshots/game.jpg) | ![Admin page for clues](docs/screenshots/manage-clues.jpg) |

## Features

- Two playable chapters, "The Last Cup of Chai" and "The Unfinished Story". Solving the first one unlocks the second. Eight more chapters are shown as coming soon.
- Crime scenes with hidden clues, puzzles, hints, an evidence board, a timer and a score
- Register, login and logout with hashed passwords and a secure cookie
- Profile page with picture upload, ranks, achievements and case history
- Search and filter for chapters, clues and users
- Create, read, update and delete for clues, with picture upload
- Loading, error and 404 messages, and a layout for phones and computers

## Roles

| Role | What they can do |
| --- | --- |
| User | Play the chapters and edit their own profile |
| Worker | Everything a user can do, and manage the clues of their assigned chapters |
| Admin | Everything a user can do, manage all clues, change roles, assign chapters and delete users |

## Tech stack

- Next.js 16 (App Router) and React 19, in JavaScript
- Tailwind CSS 4
- MongoDB Atlas with Mongoose
- bcryptjs for passwords and jose for the login cookie
- Cloudinary for uploaded pictures
- Vercel for hosting

## Database collections

| Collection | What it holds |
| --- | --- |
| `users` | Name, email, hashed password, role, assigned chapters, picture, total score |
| `chapters` | Number, title, summary, image, difficulty, status |
| `clues` | Chapter, scene, title, description, type, picture, position in the scene |
| `progresses` | Found clues, solved puzzles, hints, wrong guesses and score of each player |

## Run it on your computer

You need Node.js 20.9 or newer, a MongoDB Atlas database and a free Cloudinary account.

1. Download the project and install the packages:

   ```bash
   git clone https://github.com/Nooreyy/mindmaze.git
   cd mindmaze
   npm install
   ```

2. Create a file named `.env.local` in the main folder with these variables:

   | Name | What it is |
   | --- | --- |
   | `MONGODB_URI` | Connection string of your MongoDB database |
   | `SESSION_SECRET` | A long random text that signs the login cookie |
   | `CLOUDINARY_URL` | Looks like `cloudinary://API_KEY:API_SECRET@CLOUD_NAME` |

3. Start the website and open http://localhost:3000:

   ```bash
   npm run dev
   ```

The chapters and clues are added to the database by themselves the first time they are needed. Every new account is a normal user. To make the first admin, change `role` to `admin` for that user in MongoDB. After that, the admin can change roles on the website.

## Main folders

| Folder | What is inside |
| --- | --- |
| `app` | Pages and API routes |
| `components` | Reusable parts such as buttons, cards, forms and game screens |
| `data` | The story of each chapter |
| `lib` | Shared code for the database, login, score and checks |
| `models` | Mongoose models |
