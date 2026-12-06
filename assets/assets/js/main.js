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
                <div class="cover"><i class="${icon}"></i></div>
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
    document.getElementById('profile.professionalExperience').innerHTML = profileData.professionalExperience
        .map(experience => `
            <li>
                <h3>${escapeHTML(experience.name)}</h3>
                <span class="period">${escapeHTML(experience.period)}</span>
                <p>${escapeHTML(experience.description)}</p>
            </li>
        `).join('')
}

function setupMenu() {
    const toggle = document.querySelector('.menu-toggle')
    const nav = document.querySelector('.nav')

    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open')
        toggle.setAttribute('aria-expanded', open)
        toggle.querySelector('i').className = open ? 'ri-close-line' : 'ri-menu-line'
    })

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        nav.classList.remove('open')
        toggle.setAttribute('aria-expanded', false)
        toggle.querySelector('i').className = 'ri-menu-line'
    }))
}

function setupScrollEffects() {
    const sections = document.querySelectorAll('.reveal')
    const links = document.querySelectorAll('.nav a')

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('visible')
            links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`))
        })
    }, { threshold: 0.2 })

    sections.forEach(section => observer.observe(section))
}

document.getElementById('year').innerText = new Date().getFullYear()
setupMenu()
setupScrollEffects();

(async () => {
    const profileData = await fetchProfileData()
    updateProfileInfo(profileData)
    updateHardSkills(profileData)
    updateTags('profile.skills.softSkills', profileData.skills.softSkills)
    updateTags('profile.languages', profileData.languages)
    updatePortfolio(profileData)
    updateProfessionalExperience(profileData)
})()
