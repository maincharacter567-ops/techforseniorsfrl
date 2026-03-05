# Export CTM NGO to GitHub

Follow these steps to push this project to your GitHub repository.

---

## Option A: Using Git (command line)

### 1. Install Git (if needed)

- Download: **https://git-scm.com/download/win**
- Run the installer (defaults are fine).
- Close and reopen your terminal/Cursor after installing.

### 2. Create a new repository on GitHub

1. Go to **https://github.com/new**
2. Set **Repository name** (e.g. `ctm-ngo`).
3. Choose **Public**.
4. **Do not** add a README, .gitignore, or license (this project already has them).
5. Click **Create repository**.

### 3. Open terminal in your project folder

In Cursor: **Terminal → New Terminal**, then:

```powershell
cd "c:\Users\Vedant\OneDrive\Desktop\ctm-ngo"
```

### 4. Initialize Git and push

Run these commands one by one (replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name):

```powershell
git init
git add .
git commit -m "Initial commit: CTM NGO full-stack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Example:** If your repo URL is `https://github.com/vedant/ctm-ngo`:

```powershell
git remote add origin https://github.com/vedant/ctm-ngo.git
git push -u origin main
```

If GitHub asks for login, use your GitHub username and a **Personal Access Token** (not your password). Create one: **GitHub → Settings → Developer settings → Personal access tokens**.

---

## Option B: Using GitHub Desktop

1. Install **GitHub Desktop**: https://desktop.github.com/
2. **File → Add Local Repository** → choose `c:\Users\Vedant\OneDrive\Desktop\ctm-ngo`
3. If it says "not a Git repository", click **Create a repository** and use that folder.
4. Add all files, write commit message: `Initial commit: CTM NGO full-stack app`
5. **Publish repository** to GitHub (pick account and name, then Publish).

---

## Option C: Using VS Code / Cursor Source Control

1. Open the `ctm-ngo` folder in Cursor.
2. Press **Ctrl+Shift+G** (Source Control).
3. Click **Initialize Repository** if asked.
4. Stage all files (click **+** next to "Changes").
5. Enter message: `Initial commit: CTM NGO full-stack app` → **Commit**.
6. Click **Publish Branch** and sign in to GitHub; choose account and new repo name.

---

## After pushing

- **Do not** commit the `.env` file (it’s in `.gitignore`). On a new machine or deployment, copy `.env.example` to `.env` and fill in values.
- Your repo will contain all source code; collaborators can clone and run with `npm install`, `npx prisma migrate dev`, and `npm run prisma:seed` as in the main README.
