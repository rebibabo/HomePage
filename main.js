// main.js
const langButtons = document.querySelectorAll('.lang-switch button');
const contentDiv = document.getElementById('content');
let currentLang = 'zh';

function renderPage(lang) {
  currentLang = lang;
  const t = window.translations[lang];
  
  document.getElementById('name').textContent = t.name;
  document.getElementById('contact').innerHTML = `${t.email} • ${t.phone} • <a href="${t.github}" target="_blank">GitHub</a>`;
  
  langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  
  let html = '';
  
  // 教育
  html += `<h2>${t.edu.title}</h2>`;
  html += `<h3>${t.edu.cuhk}</h3><p>${t.edu.cuhk_major} • ${t.edu.cuhk_time}</p>`;
  html += `<h3>${t.edu.hust}</h3><p>${t.edu.hust_major} • ${t.edu.hust_time}</p>`;
  html += `<p>${t.edu.gpa}<br>${t.edu.ielts}<br>${t.edu.courses}<br>${t.edu.honors}</p>`;
  
  // 校园经历
  html += `<h2>${t.campus.title}</h2><ul>`;
  t.campus.items.forEach(item => html += `<li>${item}</li>`);
  html += `</ul>`;
  
  // 项目经历 (凸显技术)
  html += `<h2>${t.projects.title}</h2>`;
  t.projects.items.forEach(p => {
    html += `<div class="project-item">
      <h3>${p.name}${p.highlight ? ` <span class="highlight">${p.highlight}</span>` : ''}</h3>
      <p><small>${p.period}</small></p>
      ${p.tags ? `<div class="tags">${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : ''}
      <ul>${p.desc.map(d => `<li>${d}</li>`).join('')}</ul>
    </div>`;
  });
  
  // 工作/实习
  html += `<h2>${t.work.title}</h2>`;
  t.work.items.forEach(w => {
    html += `<div class="work-item">
      <h3>${w.company} - ${w.role}</h3>
      <p>${w.location} • ${w.period}</p>
      <ul>${w.desc.map(d => `<li>${d}</li>`).join('')}</ul>
    </div>`;
  });
  
  // 技术能力
  html += `<h2>${t.skills.title}</h2>`;
  t.skills.categories.forEach(cat => {
    html += `<h4>${cat.name}</h4><p>${cat.items}</p>`;
  });
  
  // 荣誉奖项
  html += `<h2>${t.awards.title}</h2><ul>`;
  t.awards.items.forEach(item => html += `<li>${item}</li>`);
  html += `</ul>`;
  
  // 兴趣爱好
  html += `<h2>${t.interests.title}</h2><ul>`;
  t.interests.content.forEach(item => html += `<li>${item}</li>`);
  html += `</ul>`;
  
  contentDiv.innerHTML = html;
}

langButtons.forEach(btn => btn.addEventListener('click', () => renderPage(btn.dataset.lang)));
renderPage('zh');