# Deploying Your Portfolio Live on Microsoft Azure

Your portfolio is pre-configured for **Microsoft Azure Static Web Apps** (free tier available, global CDN, automatic SSL/HTTPS):

- SPA routing & headers config: `public/staticwebapp.config.json` (copied automatically to `dist/staticwebapp.config.json`)
- GitHub Actions CI/CD workflow: `.github/workflows/azure-static-web-apps.yml`

---

## Option 1: Deploy via GitHub + Azure Portal (Recommended, Automatic Updates)

1. **Push this folder to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/Ariful-Islam010/portfolio.git
   git push -u origin main
   ```
2. **Create Static Web App in Azure Portal:**
   - Sign in to [portal.azure.com](https://portal.azure.com)
   - Click **Create a resource** → Search **Static Web App** → **Create**
   - Select **Free** hosting plan
   - Under **Deployment details**, choose **GitHub**, authorize your account, and select your repository + `main` branch
   - Build Presets: **Custom** (or **React / Vite**)
     - **App location:** `/`
     - **Api location:** *(leave empty)*
     - **Output location:** `dist`
   - Click **Review + create** → **Create**
3. Azure will automatically add `AZURE_STATIC_WEB_APPS_API_TOKEN` to your GitHub repo secrets and deploy your site live to `https://<your-app>.azurestaticapps.net`!

---

## Option 2: Direct Deploy from Terminal (Azure SWA CLI, No GitHub Setup Needed)

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy `dist/` directly using the Azure Static Web Apps CLI:
   ```bash
   npx @azure/static-web-apps-cli login
   npx @azure/static-web-apps-cli deploy ./dist --env production
   ```
