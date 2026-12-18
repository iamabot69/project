# Project Makima

A responsive, dark premium-style college project showcase website.

## Preview locally
Open `index.html` in a web browser. No build tools or installation are required.

## Change the website name
Open `config.js` and edit:
```js
siteName: "Project Makima",
```
Save the file. The name updates in the navigation, page title, introduction, and footer.

You can also change `contactEmail` in the same file.

## Customize the content
Open `index.html` in a text editor and replace the sample descriptions, feature cards, timeline steps, and contact text with your actual project information. The gallery artwork is CSS-based placeholder artwork; replace it with your own project screenshots when ready.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com.
2. Click **New repository**. Name it `project-makima` and choose **Public**.
3. Upload all files from this folder (`index.html`, `styles.css`, `script.js`, `config.js`, `README.md`) to the repository's root.
4. Open the repository's **Settings** → **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then click **Save**.
7. Wait a minute or two. Your site will be published at:
   `https://YOUR-USERNAME.github.io/project-makima/`

Whenever you edit files and commit the changes to GitHub, GitHub Pages republishes the site automatically.

## Alternative: Netlify
Create a free account at https://www.netlify.com/ and use **Add new site** → **Deploy manually**. Drag the whole project folder into the deploy area. Netlify will give you a public URL.
