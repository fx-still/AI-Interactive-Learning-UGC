# CoLearn

CoLearn is an interactive textbook community prototype. Browse and save textbooks in Community, manage your collection in My Library, and explore four interactive modules in *The Life of a Linear Program*.

## Open the website

### Option 1: Hosted demo

[Open the hosted demo](https://learnspace-interactive-learning.squarefawn16.chatgpt.site/)

The current deployment uses the original **LearnSpace** branding and requires access. If the page says you do not have access, ask the site owner for an invitation, or run the project locally with Option 2.

### Option 2: Run locally

With Git and Node.js installed, run:

```bash
git clone --branch main https://github.com/fx-still/AI-Interactive-Learning-UGC.git
cd AI-Interactive-Learning-UGC/frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or the URL printed by Vite if it uses a different port. To open the interactive reader, choose **My Library → Created → The Life of a Linear Program**.

See the [frontend README](frontend/README.md) for build and configuration details.
