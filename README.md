# M S Madhumitha — Data Analyst Portfolio

Responsive, recruiter-friendly portfolio built with plain HTML, CSS and JavaScript. No build tools or package installation are needed.

## Preview locally
1. Extract the ZIP.
2. Add your final resume PDF to `assets/resume/` using the exact filename below.
3. Open `index.html` in a modern browser. For a local server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Resume PDF — required before publishing
The uploaded file was a DOCX, not the final PDF requested for the website. To avoid creating a fake or altered PDF, this ZIP intentionally does not contain a placeholder. Add your final PDF here:

`assets/resume/M_S_Madhumitha_Data_Analyst_Resume.pdf`

The View Resume and Download Resume links already point to that exact relative path. Once the PDF is added, View opens it in a new tab and Download uses the requested filename. If opening directly with `file://`, the browser's built-in PDF viewer/download behaviour applies.

## Project filters
The filter buttons work client-side without reloading:
- All Projects: all five projects
- Python: Olist E-Commerce Sales Analysis; Sales Data Analysis
- SQL: Olist E-Commerce Sales Analysis; Customer Retention & Cohort Analysis
- Excel: HR Analytics & Workforce Insights Dashboard; Smart Canteen
- Power BI: Olist E-Commerce Sales Analysis

## Features
- Responsive desktop, tablet and mobile layouts
- Sticky navigation and mobile hamburger menu
- Light/dark theme toggle (browser preference saved locally)
- Five project cards, technology filters and clickable repository links
- Certificate links only for the four supplied verification URLs
- Email, GitHub and LinkedIn links
- Smooth scrolling, active section navigation, back-to-top button
- SEO metadata, favicon and reduced-motion support

## GitHub Pages deployment
1. Create a GitHub repository and upload the contents of this folder, keeping `index.html` at the repository root.
2. Open repository **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Add the final resume PDF before publishing if you want the resume links live.

## Netlify deployment
1. Choose **Add new site → Deploy manually** in Netlify.
2. Drag this extracted project folder into the deploy area, or connect its GitHub repository.
3. No build command is required; publish from the project root.
4. Add the PDF at the path above before deployment/redeployment.

## Folder structure
```text
Madhumitha_Data_Analyst_Portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── resume/  (add final PDF here)
├── README.md
└── favicon.ico
```

## Accuracy notes
- Olist analysis discusses revenue based on order-item prices and does not claim actual profit, net profit or profit margin because product-cost data is unavailable.
- HR dashboard controls are described as data-validation dropdown filters, not native Excel slicers; summary tables are formula-driven, not native PivotTables.
- Datavalley internship details are limited to the title, organization and the supplied resume bullets.
- NPTEL courses show the supplied scores and no invented certificate URLs.
- Smart Canteen links to the supplied GitHub repository.
