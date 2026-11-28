import { type RpgClientEngineHooks } from '@rpgjs/client'

const STORAGE_KEY = 'technology-commons-pc-eng-skills-v1'

function savedSkills(): string[] {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
        return Array.isArray(value) ? value : []
    } catch {
        return []
    }
}

function renderSkillState(skills: string[], badges: string[]) {
    const skillCount = document.querySelector<HTMLElement>('[data-skill-count]')
    const badgeCount = document.querySelector<HTMLElement>('[data-badge-count]')
    const strip = document.querySelector<HTMLElement>('[data-skill-strip]')
    const objective = document.querySelector<HTMLElement>('[data-current-objective]')
    if (skillCount) skillCount.textContent = `${skills.length}/6`
    if (badgeCount) badgeCount.textContent = `${badges.length}/2 badges`
    if (strip) {
        strip.innerHTML = Array.from({ length: 6 }, (_, index) =>
            `<i class="${index < skills.length ? 'is-captured' : ''}" aria-hidden="true"></i>`
        ).join('')
    }
    if (objective) {
        const nextObjectives = [
            'find 1 START',
            'find 2 MEASURE',
            'find 3 BUILD',
            'find 4 KVL + KCL',
            'find 5 LINUX',
            'find 6 PROJECT',
            'chapter complete'
        ]
        objective.textContent = nextObjectives[Math.min(skills.length, 6)]
    }
}

const client: RpgClientEngineHooks = {
    onConnected(_engine, socket) {
        socket.on('pc-eng.request-skills', () => {
            socket.emit('pc-eng.restore-skills', savedSkills())
        })
        socket.on('pc-eng.skill-state', ({ skills, badges }: { skills: string[], badges: string[] }) => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(skills))
            renderSkillState(skills, badges)
        })
        socket.on('pc-eng.open-mission', ({ href }: { href: string }) => {
            const target = new URL(href, window.location.href).href
            if (window.parent && window.parent !== window) {
                window.parent.location.href = target
                return
            }
            window.location.href = target
        })
        socket.emit('pc-eng.restore-skills', savedSkills())
    }
}

export default client
