'use strict';

const workflows = [
  { name: 'Patient referral', reliability: 87, blind: 8, review: 12, cases: 100, step: 'Permission verification', finding: 'Missing and restricted reports are confused in this fictional scenario.', experiment: 'Add paired examples, validate access controls, and replay on independent referrals.' },
  { name: 'Document processing', reliability: 96, blind: 3, review: 7, cases: 250, step: 'Document classification', finding: 'Some low-quality scans are routed incorrectly in this fictional scenario.', experiment: 'Expand low-quality document examples and compare outcomes with human review.' },
  { name: 'Insurance verification', reliability: 78, blind: 16, review: 22, cases: 150, step: 'Policy eligibility', finding: 'Rare coverage exceptions have sparse reference cases in this fictional scenario.', experiment: 'Add exception cases and validate eligibility routing with domain experts.' },
  { name: 'Appointment scheduling', reliability: 99, blind: 2, review: 3, cases: 200, step: 'Time zone normalization', finding: 'Infrequent scheduling edge cases cause confusion in this fictional scenario.', experiment: 'Add deterministic time zone normalization and rerun independent scheduling cases.' },
  { name: 'Clinical summarization', reliability: 94, blind: 6, review: 15, cases: 300, step: 'Report synthesis', finding: 'Long, ambiguous notes create uncertainty in this fictional scenario.', experiment: 'Evaluate generated summaries against independently reviewed reference summaries.' }
];

const filters = document.getElementById('filters');
const buttons = workflows.map((workflow, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = workflow.name;
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => renderReport(index));
  filters.append(button);
  return button;
});

function renderReport(index) {
  const workflow = workflows[index];
  buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
  document.getElementById('report-title').textContent = workflow.name;
  const metrics = [
    ['Illustrative reliability', workflow.reliability, true],
    ['Illustrative blind-spot mass', workflow.blind, true],
    ['Illustrative human review', workflow.review, true],
    ['Synthetic test cases', workflow.cases, false]
  ];
  document.getElementById('kpis').replaceChildren(...metrics.map(([label, value, percentage]) => {
    const item = document.createElement('div');
    item.className = 'kpi';
    const name = document.createElement('span');
    name.textContent = label;
    const number = document.createElement('b');
    number.textContent = value;
    if (percentage) {
      const unit = document.createElement('span');
      unit.textContent = '%';
      number.append(unit);
    }
    item.append(name, number);
    return item;
  }));
  document.getElementById('failure').textContent = workflow.step;
  document.getElementById('finding').textContent = workflow.finding;
  document.getElementById('next').textContent = workflow.experiment;
}

const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    menu.focus();
  }
});

// Preserve links to the technical sections from the previous website.
function revealLinkedSection() {
  const sectionId = location.hash.slice(1);
  const target = document.getElementById(sectionId === 'architecture' ? 'basic-architecture' : sectionId);
  const details = target?.querySelector('details');
  if (target?.classList.contains('technical-item') && details) {
    details.open = true;
    if (sectionId === 'architecture') target.scrollIntoView({ behavior: 'instant' });
  }
}
window.addEventListener('hashchange', revealLinkedSection);
revealLinkedSection();
