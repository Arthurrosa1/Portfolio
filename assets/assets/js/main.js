function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c])
}

function updateProfileInfo(profileData) {
    const photo = document.getElementById('profile.photo')
    photo.src = profileData.photo
    photo.alt = profileData.name

    document.getElementById('profile.name').innerText = profileData.name
    document.getElementById('profile.job').innerText = profileData.job
    document.getElementById('profile.location').innerText = profileData.location

    const email = document.getElementById('profile.email')
    email.innerText = profileData.email
    email.href = `mailto:${profileData.email}`

    const contactEmail = document.getElementById('contact.email')
    contactEmail.href = `mailto:${profileData.email}`
    contactEmail.querySelector('small').innerText = profileData.email
}

function updateAbout(profileData) {
    document.getElementById('profile.about').innerHTML = (profileData.about || [])
        .map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')
}

function updateCertifications(profileData) {
    const certifications = profileData.certifications || []
    const container = document.getElementById('profile.certifications')

    if (!certifications.length) {
        container.innerHTML = '<p class="empty">Em breve.</p>'
        return
    }

    container.innerHTML = certifications.map(cert => `
        <article class="cert">
            ${cert.logo
                ? `<span class="logo"><img src="${escapeHTML(cert.logo)}" alt="Logo ${escapeHTML(cert.issuer)}"></span>`
                : '<span class="icon"><i class="ri-award-line"></i></span>'}
            <div class="cert-body">
                <h3>${escapeHTML(cert.name)}</h3>
                <p>${escapeHTML([cert.issuer, cert.year].filter(Boolean).join(' · '))}</p>
                ${cert.url ? `<a class="link" href="${escapeHTML(cert.url)}" target="_blank" rel="noopener">${escapeHTML(cert.linkLabel || 'Ver certificado')} <i class="ri-arrow-right-up-line"></i></a>` : ''}
            </div>
        </article>
    `).join('')
}

function updateHardSkills(profileData) {
    document.getElementById('profile.skills.hardSkills').innerHTML = profileData.skills.hardSkills
        .map(skill => `
            <div class="skill">
                <img src="${escapeHTML(skill.logo)}" alt="${escapeHTML(skill.name)}">
                <p>${escapeHTML(skill.name)}</p>
            </div>
        `).join('')
}

function updateTags(id, items) {
    document.getElementById(id).innerHTML = items
        .map(item => `<li>${escapeHTML(item)}</li>`).join('')
}

function updatePortfolio(profileData) {
    document.getElementById('profile.portfolio').innerHTML = profileData.portfolio.map(project => {
        const [title, ...rest] = project.name.split(' - ')
        const description = rest.join(' - ')
        const icon = project.github ? 'ri-github-fill' : 'ri-code-s-slash-line'
        const label = project.github ? 'Acessar repositório' : 'Acessar projeto'

        return `
            <article class="project">
                <div class="cover">
                    ${project.banner
                        ? `<img src="${escapeHTML(project.banner)}" alt="Banner do projeto ${escapeHTML(title)}" loading="lazy">`
                        : `<i class="${icon}"></i>`}
                </div>
                <div class="body">
                    <h3>${escapeHTML(title)}</h3>
                    <p>${escapeHTML(description)}</p>
                    <a class="link" href="${escapeHTML(project.url)}" target="_blank" rel="noopener">
                        ${label} <i class="ri-arrow-right-up-line"></i>
                    </a>
                </div>
            </article>
        `
    }).join('')
}

function updateProfessionalExperience(profileData) {
    const container = document.getElementById('profile.professionalExperience')

    container.innerHTML = profileData.professionalExperience
        .map((experience, index) => `
            <li class="${experience.current ? 'is-current' : ''}">
                <div class="exp-head">
                    ${experience.logo
                        ? `<span class="exp-logo"><img src="${escapeHTML(experience.logo)}" alt="Logo ${escapeHTML(experience.company)}"></span>`
                        : '<span class="exp-logo"><i class="ri-briefcase-4-line"></i></span>'}
                    <div class="exp-title">
                        <h3>${escapeHTML(experience.role)}</h3>
                        <span class="company"><i class="ri-building-line"></i>${escapeHTML(experience.company)}</span>
                    </div>
                    <span class="period">
                        ${experience.current ? '<span class="pulse" aria-hidden="true"></span>' : '<i class="ri-calendar-line"></i>'}
                        ${escapeHTML(experience.period)}
                    </span>
                </div>
                ${experience.description ? `<p class="exp-desc">${escapeHTML(experience.description)}</p>` : ''}
                ${experience.highlights?.length ? `
                    <button class="exp-toggle" type="button" aria-expanded="false" aria-controls="exp-highlights-${index}">
                        <i class="ri-add-line" aria-hidden="true"></i>
                        <span>Ver detalhes</span>
                    </button>
                    <div class="exp-collapse" id="exp-highlights-${index}">
                        <ul class="exp-highlights">
                            ${experience.highlights.map(item => `<li><i class="ri-checkbox-circle-fill"></i><span>${escapeHTML(item)}</span></li>`).join('')}
                        </ul>
                    </div>` : ''}
                ${experience.tags?.length ? `
                    <ul class="tags exp-tags">
                        ${experience.tags.map(tag => `<li>${escapeHTML(tag)}</li>`).join('')}
                    </ul>` : ''}
            </li>
        `).join('')

    container.addEventListener('click', (event) => {
        const toggle = event.target.closest('.exp-toggle')
        if (!toggle) return

        const expanded = toggle.getAttribute('aria-expanded') === 'true'
        toggle.setAttribute('aria-expanded', String(!expanded))
        toggle.querySelector('span').textContent = expanded ? 'Ver detalhes' : 'Ocultar detalhes'
    })
}

function setupMenu() {
    const links = document.querySelectorAll('.nav a')

    links.forEach(link => link.addEventListener('click', () => {
        links.forEach(other => other.classList.toggle('active', other === link))
    }))
}

function setupThemeToggle() {
    const root = document.documentElement
    const toggle = document.querySelector('.theme-toggle')
    const icon = toggle.querySelector('i')

    const apply = (theme) => {
        root.dataset.theme = theme
        icon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line'
        toggle.setAttribute('aria-label', theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro')
    }

    apply(root.dataset.theme || 'light')

    toggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
        localStorage.setItem('theme', next)
        apply(next)
    })
}

function setupScrollEffects() {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
        })
    }, { threshold: 0.2 })

    sections.forEach(section => observer.observe(section))
}

document.getElementById('year').innerText = new Date().getFullYear()
setupMenu()
setupThemeToggle()
setupScrollEffects();

(async () => {
    const profileData = await fetchProfileData()
    updateProfileInfo(profileData)
    updateAbout(profileData)
    updateHardSkills(profileData)
    updateTags('profile.skills.softSkills', profileData.skills.softSkills)
    updateTags('profile.languages', profileData.languages)
    updatePortfolio(profileData)
    updateProfessionalExperience(profileData)
    updateCertifications(profileData)
})()
