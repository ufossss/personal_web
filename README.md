# Xuxiang Zhang Personal Homepage

This is a lightweight static personal academic homepage generated from the provided CV.

## Preview

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish Online

The simplest public hosting option for this static site is GitHub Pages:

1. Create a new GitHub repository, for example `personal_website`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Open the repository on GitHub and go to `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and `/root`, then save.
6. After GitHub finishes deployment, your homepage will be available at:

```text
https://YOUR_GITHUB_USERNAME.github.io/personal_website/
```

If you want a shorter address, rename the repository to `YOUR_GITHUB_USERNAME.github.io`.
Then the homepage will be available at:

```text
https://YOUR_GITHUB_USERNAME.github.io/
```

Other good options are Vercel, Netlify, or a university server. Since this site is fully static, any platform that can host plain HTML/CSS/JS will work.

## Content To Confirm

- Portrait photo or professional avatar.
- Links for Google Scholar, GitHub, LinkedIn, ResearchGate, lab page, or personal blog.
- Public links for remaining manuscripts, projects, code repositories, and datasets when available.
- Whether to add downloadable CV files.
- Preferred deployment target: GitHub Pages, Vercel, Netlify, school server, or custom domain.
