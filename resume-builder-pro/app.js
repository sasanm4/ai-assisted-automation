// Resume Builder Pro — live preview, templates, local autosave. No uploads.
const SAMPLE = {
  name: 'Sample Candidate',
  headline: 'Customer Support Specialist | Data & Excel',
  email: 'sample@example.com', location: 'Sample City', website: 'example.com',
  summary: 'Support specialist who resolves technical issues in clear written steps, cleans messy data, and documents every fix so teams can repeat it.',
  experience: 'Support Specialist | Sample Company | 2023 - Present\n- Resolved wallet, account, and app issues with written step-by-step guidance\n- Cleaned and deduplicated customer spreadsheets, cutting manual checks\n\nData Assistant | Sample Org | 2021 - 2023\n- Built research matrices comparing sources and verifying claims',
  skills: 'Customer support, Excel, CSV cleanup, Research, Troubleshooting, HTML/CSS, Python basics',
  education: 'Sample University — BSc (sample entry)'
};
const form = document.getElementById('editor');
const $ = id => document.getElementById(id);
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function render(data) {
  $('r-name').textContent = data.name || 'Your Name';
  $('r-headline').textContent = data.headline || '';
  $('r-contact').textContent = [data.email, data.location, data.website].filter(Boolean).join(' · ');
  $('r-summary').textContent = data.summary || '';
  $('r-education').textContent = data.education || '';
  $('r-skills').innerHTML = (data.skills || '').split(',').map(s => s.trim()).filter(Boolean)
    .map(s => `<li>${esc(s)}</li>`).join('');
  $('r-experience').innerHTML = (data.experience || '').split(/\n\s*\n/).filter(Boolean).map(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    const [title, ...rest] = lines;
    const bullets = rest.filter(l => l.startsWith('-')).map(l => `<li>${esc(l.slice(1).trim())}</li>`).join('');
    const [role, company, dates] = title.split('|').map(s => (s || '').trim());
    return `<div class="role"><strong>${esc(role)}</strong> <span class="meta">${esc(company)} ${dates ? '· ' + esc(dates) : ''}</span><ul>${bullets}</ul></div>`;
  }).join('');
}
function collect() { return Object.fromEntries(new FormData(form).entries()); }
function apply(data) { for (const [k, v] of Object.entries(data)) if (form.elements[k]) form.elements[k].value = v; render(data); }
form.addEventListener('input', () => { const d = collect(); localStorage.setItem('resume-builder-pro', JSON.stringify(d)); render(d); });
$('template').addEventListener('change', e => { $('resume').className = 'resume ' + e.target.value; });
$('accent').addEventListener('input', e => document.documentElement.style.setProperty('--accent', e.target.value));
$('printBtn').addEventListener('click', () => window.print());
$('sampleBtn').addEventListener('click', () => apply(SAMPLE));
$('clearBtn').addEventListener('click', () => { localStorage.removeItem('resume-builder-pro'); form.reset(); render({}); });
try { apply(JSON.parse(localStorage.getItem('resume-builder-pro')) || SAMPLE); } catch { apply(SAMPLE); }
