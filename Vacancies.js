// 1. INJECT CSS STYLES
// We take the exact CSS from the source file and inject it into the document head.
const styles = `
    body {
        background-color: #1a2634;
        font-family: Arial, sans-serif;
        color: white;
        margin: 0;
        padding: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
    }
    header {
        padding: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .logo-box {
        width: 80px;
        height: 80px;
        background-color: black;
        border: 2px solid #0ea5e9;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: orange;
        font-weight: bold;
        font-size: 12px;
    }
    .header-title h1 {
        color: #0ea5e9;
        margin: 0;
        font-size: 32px;
        text-transform: uppercase;
    }
    .header-title p {
        color: #ccc;
        margin: 5px 0 0 0;
        font-size: 14px;
    }
    nav {
        background-color: #0f172a;
        border-top: 1px solid #334155;
        border-bottom: 1px solid #334155;
        padding: 10px 0;
    }
    nav ul {
        list-style-type: none;
        padding: 0;
        margin: 0;
        text-align: center;
    }
    nav ul li {
        display: inline;
        margin: 0 15px;
    }
    nav a {
        text-decoration: none;
        color: #cbd5e1;
        font-size: 16px;
    }
    nav a:hover {
        color: white;
        text-decoration: underline;
    }
    nav a.active {
        background-color: #0ea5e9;
        color: white;
        padding: 5px 15px;
        border-radius: 4px;
        text-decoration: none;
    }
    main {
        flex-grow: 1;
        padding: 40px 20px;
        display: flex;
        justify-content: center;
    }
    .container {
        width: 100%;
        max-width: 900px;
        display: flex;
        gap: 40px;
    }
    .content-area {
        flex: 2;
        background-color: #243447;
        padding: 30px;
        border-radius: 8px;
        border: 1px solid #475569;
    }
    h2 {
        color: #0ea5e9;
        border-bottom: 1px solid #475569;
        padding-bottom: 10px;
        margin-top: 0;
    }
    .job-list { margin-top: 20px; }
    .job-item {
        background-color: #1e293b;
        border: 1px solid #334155;
        padding: 15px;
        margin-bottom: 15px;
    }
    .job-title {
        color: white;
        font-weight: bold;
        font-size: 18px;
        display: block;
        margin-bottom: 5px;
    }
    .job-ref {
        color: #0ea5e9;
        font-size: 12px;
        margin-bottom: 10px;
        display: block;
    }
    .apply-btn {
        background-color: #0ea5e9;
        color: white;
        border: none;
        padding: 5px 10px;
        cursor: pointer;
        font-size: 14px;
        margin-top: 10px;
    }
    .apply-btn:hover { background-color: #0284c7; }
    .side-logo-container {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
    }
    .big-circle {
        width: 150px;
        height: 150px;
        background-color: #7f1d1d;
        border-radius: 50%;
        border: 4px solid #0ea5e9;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: orange;
        font-weight: bold;
        font-family: 'Courier New', Courier, monospace;
        font-size: 24px;
        transform: rotate(-10deg);
        margin-bottom: 10px;
    }
    footer {
        background-color: #0f172a;
        padding: 20px;
        text-align: center;
        border-top: 1px solid #334155;
    }
    .footer-logos {
        display: flex;
        justify-content: center;
        gap: 20px;
        align-items: center;
        flex-wrap: wrap;
    }
    .logo-placeholder {
        background: white;
        color: black;
        padding: 5px 10px;
        font-size: 12px;
        font-weight: bold;
        border-radius: 4px;
    }
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

// 2. DATA OBJECTS
// Instead of writing HTML 4 times, we make an array of jobs
const vacancies = [
    { title: "Senior Full Stack Developer", ref: "Ref: HB-DEV-01", desc: "Looking for an experienced developer with React and Node.js skills." },
    { title: "UX/UI Designer", ref: "Ref: HB-DES-04", desc: "We need a creative designer to improve user interfaces." },
    { title: "Junior Database Administrator", ref: "Ref: HB-DB-02", desc: "Internship opportunity for SQL database management." },
    { title: "Systems Analyst", ref: "Ref: HB-SYS-05", desc: "Analyze and improve our internal IT infrastructure and client systems." }
];

const navLinks = [
    { text: "Home", url: "index.html" },
    { text: "Profile", url: "profile.html" },
    { text: "Employees", url: "employees.html" },
    { text: "Vacancies", url: "vacancies.html", active: true },
    { text: "Join Us", url: "Join Us.html" },
    { text: "Links", url: "Links.html" }
];

// 3. BUILD DOM HELPERS
function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.innerText = text;
    return el;
}

// 4. CONSTRUCTION

// --- Header ---
const header = document.createElement('header');
const logoBox = createEl('div', 'logo-box');
logoBox.innerHTML = "The<br>Hot<br>Beans"; // Using innerHTML for line breaks
const headerTitle = createEl('div', 'header-title');
headerTitle.appendChild(createEl('h1', null, 'The Hot Beans'));
headerTitle.appendChild(createEl('p', null, 'Web Development Excellence © 2025'));
header.append(logoBox, headerTitle);

// --- Navigation ---
const nav = document.createElement('nav');
const ul = document.createElement('ul');
navLinks.forEach(link => {
    const li = document.createElement('li');
    const a = createEl('a', link.active ? 'active' : '', link.text);
    a.href = link.url;
    li.appendChild(a);
    ul.appendChild(li);
});
nav.appendChild(ul);

// --- Main Content ---
const main = document.createElement('main');
const container = createEl('div', 'container');

// Left side: Content Area
const contentArea = createEl('div', 'content-area');
contentArea.appendChild(createEl('h2', null, 'Current Vacancies'));
contentArea.appendChild(createEl('p', null, 'We are currently looking to fill the following positions. If you are interested, please contact us.'));

const jobList = createEl('div', 'job-list');

// Loop through the data to create job items dynamically
vacancies.forEach(job => {
    const item = createEl('div', 'job-item');
    item.appendChild(createEl('span', 'job-title', job.title));
    item.appendChild(createEl('span', 'job-ref', job.ref));
    item.appendChild(createEl('p', null, job.desc));
    const btn = createEl('button', 'apply-btn', 'Apply Now');
    btn.onclick = () => alert(`Applying for ${job.title}...`); // Added interactivity
    item.appendChild(btn);
    jobList.appendChild(item);
});
contentArea.appendChild(jobList);

// Right side: Side Logo
const sideLogoContainer = createEl('div', 'side-logo-container');
const bigCircle = createEl('div', 'big-circle');
bigCircle.innerHTML = "The<br>Hot<br>Beans";
sideLogoContainer.appendChild(bigCircle);

container.append(contentArea, sideLogoContainer);
main.appendChild(container);

// --- Footer ---
const footer = document.createElement('footer');
const footerLogos = createEl('div', 'footer-logos');

// Partner 1
const oracle = createEl('div', 'logo-placeholder', 'ORACLE Partner');
oracle.style.color = 'red';

// Socials
const socials = createEl('div');
socials.style.background = 'white';
socials.style.borderRadius = '20px';
socials.style.padding = '5px 15px';
socials.innerHTML = '<span style="color:black; margin:0 5px; cursor:pointer;">Twitter</span> | <span style="color:black; margin:0 5px; cursor:pointer;">Facebook</span>';

// Partner 2
const mysql = createEl('div', 'logo-placeholder', 'MySQL Enterprise');
mysql.style.color = 'blue';

footerLogos.append(oracle, socials, mysql);
footer.appendChild(footerLogos);

// 5. FINAL ASSEMBLY
// Clear body to be safe, then append all main sections
document.body.innerHTML = ''; 
document.body.append(header, nav, main, footer);