import { type RpgClientEngineHooks } from '@rpgjs/client'

const STORAGE_KEY = 'technology-commons-pc-eng-skills-v1'
const PATHWAY_URL = '../classroom-learning-paths.json'
const CATALOGUE_URL = '../../missions/mission-catalog.json'
const GALLERY_BASE = '../../../learning-worlds/project-board.html'

interface RouteNode {
    id: string
    title: string
    summary?: string
    href?: string
    requires: string[]
}

interface MissionRecord extends RouteNode {
    game_code: string
    pathway: string
    region: string
    group: string
    diagram?: string
    diagram_alt?: string
    diagram_caption?: string
}

interface TransportDestination {
    id: string
    label: string
}

interface ActiveMissionSelection {
    id: string
    gameCode: string
    title: string
    summary: string
    href: string
    routeTitles: string[]
}

interface MissionData {
    missions: MissionRecord[]
    nodes: Map<string, RouteNode>
    lookup: Map<string, MissionRecord>
}

interface GameSocket {
    emit(event: string, value?: unknown): void
    on(event: string, callback: (value?: any) => void): void
}

let activeMission: MissionRecord | null = null
let activeRoute: RouteNode[] = []
let transportActive = false

function savedSkills(): string[] {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
        return Array.isArray(value) ? value : []
    } catch {
        return []
    }
}

function siteHref(href: string): string {
    const base = new URL(GALLERY_BASE, window.location.href)
    return new URL(href, base).href
}

function currentMissionValue(): string {
    return new URLSearchParams(window.location.search).get('mission')?.trim() || ''
}

function setMissionUrl(missionId: string | null) {
    const update = (source: string) => {
        const url = new URL(source)
        if (missionId) url.searchParams.set('mission', missionId)
        else url.searchParams.delete('mission')
        return url.href
    }
    try {
        if (window.parent && window.parent !== window) {
            window.parent.location.href = update(window.parent.location.href)
            return
        }
    } catch {
        // The standalone game still works if it is embedded by a different origin.
    }
    window.location.href = update(window.location.href)
}

function collectRoute(mission: MissionRecord, nodes: Map<string, RouteNode>): RouteNode[] {
    const ordered: RouteNode[] = []
    const visited = new Set<string>()
    const visit = (id: string) => {
        if (visited.has(id)) return
        visited.add(id)
        const node = nodes.get(id)
        if (!node) return
        node.requires.forEach(visit)
        ordered.push(node)
    }
    mission.requires.forEach(visit)
    ordered.push(mission)
    return ordered
}

async function loadMissionData(): Promise<MissionData> {
    const [pathwayResponse, catalogueResponse] = await Promise.all([
        fetch(PATHWAY_URL),
        fetch(CATALOGUE_URL)
    ])
    if (!pathwayResponse.ok || !catalogueResponse.ok) {
        throw new Error('Mission data could not be loaded')
    }
    const pathway = await pathwayResponse.json()
    const catalogue = await catalogueResponse.json()

    const pathwayNodes: RouteNode[] = (pathway.nodes || []).map((node: any) => ({
        id: String(node.id),
        title: String(node.title),
        summary: String(node.summary || ''),
        href: node.notes?.[0]?.href ? siteHref(String(node.notes[0].href)) : '',
        requires: Array.isArray(node.requires) ? node.requires.map(String) : []
    }))
    const tasMissions: MissionRecord[] = (pathway.open_missions || [])
        .filter((mission: any) => mission.pathway === 'tas')
        .map((mission: any) => ({
            id: String(mission.id),
            title: String(mission.title),
            summary: String(mission.summary || ''),
            href: siteHref(String(mission.href)),
            requires: Array.isArray(mission.requires) ? mission.requires.map(String) : [],
            game_code: String(mission.game_code),
            pathway: 'tas',
            region: String(mission.region || 'foundry-district'),
            group: String(mission.group || 'Design and fabrication')
        }))
    const tejMissions: MissionRecord[] = (catalogue.missions || []).map((mission: any) => ({
        id: String(mission.id),
        title: String(mission.title),
        summary: String(mission.summary || ''),
        href: siteHref(String(mission.href)),
        requires: Array.isArray(mission.prerequisites) ? mission.prerequisites.map(String) : [],
        game_code: String(mission.game_code),
        pathway: 'tej',
        region: String(mission.region || 'signal-station'),
        group: String(mission.group || 'Computer engineering'),
        diagram: mission.diagram ? siteHref(String(mission.diagram)) : '',
        diagram_alt: String(mission.diagram_alt || ''),
        diagram_caption: String(mission.diagram_caption || '')
    }))
    const missions = [...tasMissions, ...tejMissions]
    const nodes = new Map<string, RouteNode>()
    pathwayNodes.forEach(node => nodes.set(node.id, node))
    missions.forEach(node => nodes.set(node.id, node))
    const lookup = new Map<string, MissionRecord>()
    missions.forEach(mission => {
        lookup.set(mission.id.toLowerCase(), mission)
        lookup.set(mission.game_code.toLowerCase(), mission)
    })
    return { missions, nodes, lookup }
}

function renderRoute(route: RouteNode[]) {
    const list = document.querySelector<HTMLOListElement>('[data-route-steps]')
    if (!list) return
    list.replaceChildren()
    const visible = route.slice(0, 12)
    visible.forEach((step, index) => {
        const item = document.createElement('li')
        item.textContent = `${index + 1}. ${step.title}`
        if (step.id === activeMission?.id) item.classList.add('is-destination')
        list.append(item)
    })
    if (route.length > visible.length) {
        const item = document.createElement('li')
        item.textContent = `+ ${route.length - visible.length} earlier foundations`
        list.prepend(item)
    }
}

function renderMissionMode(mission: MissionRecord | null, route: RouteNode[] = []) {
    const mode = document.querySelector<HTMLElement>('[data-game-mode]')
    const code = document.querySelector<HTMLElement>('[data-mission-code]')
    const title = document.querySelector<HTMLElement>('[data-mission-title]')
    const link = document.querySelector<HTMLAnchorElement>('[data-active-mission-link]')
    const routePanel = document.querySelector<HTMLElement>('[data-mission-route]')
    const input = document.querySelector<HTMLInputElement>('[data-mission-code-input]')
    const transport = document.querySelector<HTMLButtonElement>('[data-transport-call]')
    const visual = document.querySelector<HTMLElement>('[data-mission-visual]')
    const visualImage = document.querySelector<HTMLImageElement>('[data-mission-visual-image]')
    const visualCaption = document.querySelector<HTMLElement>('[data-mission-visual-caption]')
    if (mission) {
        if (mode) mode.textContent = 'DIRECTED MISSION'
        if (code) code.textContent = mission.game_code
        if (title) title.textContent = mission.title
        if (link) {
            link.href = mission.href || '#'
            link.textContent = `Open ${mission.title}`
        }
        if (routePanel) routePanel.hidden = false
        if (visual && visualImage && mission.diagram) {
            visual.hidden = false
            visualImage.src = mission.diagram
            visualImage.alt = mission.diagram_alt || `${mission.title} concept diagram`
            if (visualCaption) visualCaption.textContent = mission.diagram_caption || 'Concept diagram. Check the mission page for exact values and connections.'
        } else if (visual) {
            visual.hidden = true
        }
        if (input) input.value = mission.game_code
        if (transport) {
            const destination = transportDestination(mission)
            transport.hidden = false
            transport.textContent = `Begin mission · shuttle to ${destination.label}`
        }
        renderRoute(route)
        return
    }
    if (mode) mode.textContent = 'EXPLORE MODE'
    if (code) code.textContent = 'NO CODE'
    if (title) title.textContent = 'Find a mission guide'
    if (link) {
        link.href = '../../../learning-worlds/project-board.html'
        link.textContent = 'Browse the Mission Gallery'
    }
    if (routePanel) routePanel.hidden = true
    if (visual) visual.hidden = true
    if (transport) transport.hidden = true
}

function transportDestination(_mission: MissionRecord): TransportDestination {
    // Foundry is the first completed interior. Future buildings can be routed
    // here by mission region without changing the pickup sequence.
    return { id: 'foundry', label: 'Foundry' }
}

function beginMissionTransport(socket: GameSocket) {
    if (!activeMission || transportActive) return
    transportActive = true
    const destination = transportDestination(activeMission)
    const overlay = document.querySelector<HTMLElement>('[data-transport-overlay]')
    const status = document.querySelector<HTMLElement>('[data-transport-status]')
    const destinationLabel = document.querySelector<HTMLElement>('[data-transport-destination]')
    const button = document.querySelector<HTMLButtonElement>('[data-transport-call]')
    if (destinationLabel) destinationLabel.textContent = destination.label
    if (status) status.textContent = 'SHUTTLE INBOUND'
    if (button) button.disabled = true
    if (overlay) {
        overlay.hidden = false
        requestAnimationFrame(() => overlay.classList.add('is-active'))
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const boardingDelay = reducedMotion ? 180 : 1250
    const departureDelay = reducedMotion ? 420 : 2450
    const arrivalDelay = reducedMotion ? 650 : 3300
    window.setTimeout(() => {
        if (status) status.textContent = 'BOARDING'
    }, boardingDelay)
    window.setTimeout(() => {
        if (status) status.textContent = `EN ROUTE · ${destination.label.toUpperCase()}`
    }, departureDelay)
    window.setTimeout(() => {
        socket.emit('pc-eng.transport-mission', {
            destination: destination.id,
            missionId: activeMission?.id
        })
        const objective = document.querySelector<HTMLElement>('[data-current-objective]')
        if (objective) objective.textContent = 'talk to the Foundry Keeper'
    }, arrivalDelay)
    window.setTimeout(() => {
        overlay?.classList.remove('is-active')
        if (overlay) overlay.hidden = true
        if (button) {
            button.disabled = false
            button.hidden = true
        }
        const objective = document.querySelector<HTMLElement>('[data-current-objective]')
        if (objective) objective.textContent = 'talk to the Foundry Keeper'
        transportActive = false
    }, arrivalDelay + (reducedMotion ? 250 : 650))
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
        if (activeMission) {
            objective.textContent = 'board the shuttle to the Foundry'
            return
        }
        const nextObjectives = [
            'talk to 1 START',
            'find 2 MEASURE',
            'find 3 BUILD',
            'find 4 KVL + KCL',
            'find 5 LINUX',
            'find 6 PROJECT',
            activeMission ? `open ${activeMission.title}` : 'chapter complete'
        ]
        objective.textContent = nextObjectives[Math.min(skills.length, 6)]
    }
}

function selectionFor(mission: MissionRecord, route: RouteNode[]): ActiveMissionSelection {
    return {
        id: mission.id,
        gameCode: mission.game_code,
        title: mission.title,
        summary: mission.summary || '',
        href: mission.href || '',
        routeTitles: route.map(step => step.title)
    }
}

function configureControls(data: MissionData, socket: GameSocket) {
    const form = document.querySelector<HTMLFormElement>('[data-mission-loader]')
    const input = document.querySelector<HTMLInputElement>('[data-mission-code-input]')
    const error = document.querySelector<HTMLElement>('[data-code-error]')
    form?.addEventListener('submit', event => {
        event.preventDefault()
        const requested = input?.value.trim().toLowerCase() || ''
        const mission = data.lookup.get(requested)
        if (!mission) {
            if (error) error.textContent = 'Code not found. Check the Mission Gallery and try again.'
            return
        }
        if (error) error.textContent = ''
        setMissionUrl(mission.id)
    })
    document.querySelector('[data-explore-mode]')?.addEventListener('click', event => {
        event.preventDefault()
        setMissionUrl(null)
    })
    document.querySelector('[data-transport-call]')?.addEventListener('click', () => beginMissionTransport(socket))
}

async function configureMissionMode(socket: GameSocket) {
    try {
        const data = await loadMissionData()
        configureControls(data, socket)
        const requested = currentMissionValue().toLowerCase()
        activeMission = requested ? data.lookup.get(requested) || null : null
        activeRoute = activeMission ? collectRoute(activeMission, data.nodes) : []
        renderMissionMode(activeMission, activeRoute)
        socket.emit('pc-eng.set-active-mission', activeMission ? selectionFor(activeMission, activeRoute) : null)
        if (requested && !activeMission) {
            const error = document.querySelector<HTMLElement>('[data-code-error]')
            if (error) error.textContent = 'That mission code is not in the current course catalogue. Explore mode is active.'
        }
    } catch {
        renderMissionMode(null)
        const error = document.querySelector<HTMLElement>('[data-code-error]')
        if (error) error.textContent = 'Mission routes are unavailable. Explore mode still works.'
        socket.emit('pc-eng.set-active-mission', null)
    }
}

const client: RpgClientEngineHooks = {
    onConnected(engine, socket) {
        // The shuttle already provides the visible transition. RPGJS's fading
        // transition can leave its spinner over a successfully loaded image map.
        engine.renderer.transitionMode = 0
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
        void configureMissionMode(socket as GameSocket)
    }
}

export default client
