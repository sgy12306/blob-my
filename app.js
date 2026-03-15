fetch('config.json')
    .then(res => {
        if (!res.ok) throw new Error('Failed to load config');
        return res.json();
    })
    .then(data => {
        document.getElementById('name').textContent = data.name;
        document.getElementById('title').textContent = data.title;
        document.getElementById('subtitle').textContent = data.subtitle || '';
        document.getElementById('footer-name').textContent = data.name;
        document.getElementById('about-text').textContent = data.about;

        const contact = document.getElementById('contact');
        if (data.contact.email) contact.innerHTML += `<a href="mailto:${data.contact.email}">📧 ${data.contact.email}</a>`;
        if (data.contact.phone) contact.innerHTML += `<span>📱 ${data.contact.phone}</span>`;
        if (data.contact.location) contact.innerHTML += `<span>📍 ${data.contact.location}</span>`;
        if (data.contact.github) contact.innerHTML += `<a href="${data.contact.github}" target="_blank">GitHub</a>`;

        const skills = document.getElementById('skills-list');
        Object.keys(data.skills).forEach(category => {
            const tags = data.skills[category].map(s => `<span>${s}</span>`).join('');
            skills.innerHTML += `
                <div class="skill-category">
                    <h3>${category}</h3>
                    <div class="skill-tags">${tags}</div>
                </div>`;
        });

        const exp = document.getElementById('experience-list');
        data.experience.forEach(item => {
            const highlights = item.highlights.map(h => `<li>${h}</li>`).join('');
            exp.innerHTML += `
                <div class="item">
                    <h3>${item.position}</h3>
                    <div class="meta">${item.company} · ${item.period}</div>
                    <ul>${highlights}</ul>
                </div>`;
        });

        const edu = document.getElementById('education-list');
        data.education.forEach(item => {
            edu.innerHTML += `
                <div class="item">
                    <h3>${item.school}</h3>
                    <div class="meta">${item.degree} · ${item.major} · ${item.period}</div>
                </div>`;
        });

        const proj = document.getElementById('projects-list');
        data.projects.forEach(item => {
            const achievements = item.achievements.map(a => `<li>${a}</li>`).join('');
            const techTags = item.tech.map(t => `<span>${t}</span>`).join('');
            proj.innerHTML += `
                <div class="item">
                    <h3>${item.name}</h3>
                    <div class="meta">${item.company} · ${item.period}</div>
                    <p>${item.description}</p>
                    <ul>${achievements}</ul>
                    <div class="tech">${techTags}</div>
                </div>`;
        });

        const certs = document.getElementById('cert-list');
        data.certifications.forEach(cert => {
            certs.innerHTML += `<div class="cert-item">🏆 ${cert}</div>`;
        });
    })
    .catch(err => {
        console.error('Error loading config:', err);
        document.body.innerHTML = '<div style="padding:50px;text-align:center;"><h2>加载失败</h2><p>请使用HTTP服务器打开此页面，不要直接打开HTML文件</p><p>运行: python -m http.server 8080</p></div>';
    });

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});
