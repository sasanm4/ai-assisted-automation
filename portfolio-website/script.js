// Portfolio data + dark mode. Edit arrays to update the site.
const SERVICES = [
  ['Crypto Support', 'Wallet, exchange, and transaction help with safety checks first. Never share a seed phrase.'],
  ['Excel & Data Cleanup', 'Deduplication, formatting, validation, and a written changelog of every change.'],
  ['Windows & Smartphone Help', 'Methodical troubleshooting for updates, Wi-Fi, battery, storage, and boot issues.'],
  ['Research & Verification', 'Source comparison matrices with credibility scoring and checked claims.'],
  ['Resume Writing', 'ATS-friendly resumes with quantified, achievement-focused bullets.'],
  ['AI-Assisted Automation', 'Small scripts and workflows, reviewed and explained — not blindly generated.']
];
const PROJECTS = [
  ['python-utilities', 'Text/file/date utilities with tests'],
  ['excel-data-cleanup', 'CSV cleanup + profiler + sample data'],
  ['support-ticket-analyzer', 'Ticket summaries, aging, response times'],
  ['crypto-support-playbook', 'Safe written-first crypto checklists'],
  ['windows-diagnostics', 'Read-only PowerShell diagnostics'],
  ['android-adb-toolkit', 'Read-only ADB device-info scripts'],
  ['research-matrix-generator', 'Research matrix + credibility scoring'],
  ['ai-assisted-automation', 'Resume builder, invoice generator, portfolio site']
];
const card = ([title, text], href) => `<article class="card"><h3>${href ? `<a href="${href}">${title}</a>` : title}</h3><p>${text}</p></article>`;
document.getElementById('serviceGrid').innerHTML = SERVICES.map(s => card(s)).join('');
document.getElementById('projectGrid').innerHTML = PROJECTS.map(([n, d]) => card([n, d], 'https://github.com/sasanm4/' + n)).join('');
document.getElementById('year').textContent = new Date().getFullYear();
const btn = document.getElementById('themeBtn');
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
btn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
