import { Components, RpgEvent, RpgPlayer } from '@rpgjs/server'

export const SKILL_IDS = [
    'circuit-sight',
    'ohm-sense',
    'breadboard-bond',
    'loop-logic',
    'terminal-pulse',
    'systems-forge'
] as const

export interface MissionGuideSpec {
    id: typeof SKILL_IDS[number]
    prerequisite?: typeof SKILL_IDS[number]
    label: string
    trainer: string
    title: string
    story: string
    summary: string
    skillName: string
    href: string
    destinationLabel?: string
    missionHref?: string
    mapId?: string
}

export interface ActiveMissionSelection {
    id: string
    gameCode: string
    title: string
    summary: string
    href: string
    routeTitles: string[]
}

export function activeMissionSelection(player: RpgPlayer): ActiveMissionSelection | null {
    const value = player.getVariable('PC_ENG_ACTIVE_MISSION') as Partial<ActiveMissionSelection> | null
    if (!value || typeof value !== 'object') return null
    if (!value.id || !value.title || !value.href || !value.gameCode) return null
    return {
        id: String(value.id),
        gameCode: String(value.gameCode),
        title: String(value.title),
        summary: String(value.summary || ''),
        href: String(value.href),
        routeTitles: Array.isArray(value.routeTitles) ? value.routeTitles.map(String) : []
    }
}

function capturedSkills(player: RpgPlayer): string[] {
    const value = player.getVariable('PC_ENG_SKILLS')
    return Array.isArray(value) ? value.filter(id => SKILL_IDS.includes(id)) : []
}

export function emitSkillState(player: RpgPlayer) {
    const skills = capturedSkills(player)
    const badges = [
        skills.includes('breadboard-bond') ? 'Builder Badge' : null,
        skills.includes('systems-forge') ? 'Systems Badge' : null
    ].filter(Boolean)
    player.emit('pc-eng.skill-state', { skills, badges })
}

export function restoreSkillState(player: RpgPlayer, value: unknown) {
    const skills = Array.isArray(value)
        ? value.filter(id => typeof id === 'string' && SKILL_IDS.includes(id as typeof SKILL_IDS[number]))
        : []
    player.setVariable('PC_ENG_SKILLS', [...new Set(skills)])
    emitSkillState(player)
}

export function setMissionLabel(event: RpgEvent, label: string) {
    event.setComponentsTop(Components.text(label), { width: 144 })
}

export async function offerMission(event: RpgEvent, player: RpgPlayer, mission: MissionGuideSpec) {
    const skills = capturedSkills(player)
    const focus = activeMissionSelection(player)

    if (mission.prerequisite && !skills.includes(mission.prerequisite)) {
        await player.showText(`${mission.trainer}: This route is not safe yet. Meet the previous trainer and capture that skill first.`, {
            talkWith: event,
            fullWidth: true
        })
        return
    }

    const seenKey = `PC_ENG_SEEN_${mission.id}`
    if (!player.getVariable(seenKey)) {
        await player.showText(`${mission.trainer}: ${mission.story}`, {
            talkWith: event,
            fullWidth: true
        })
        player.setVariable(seenKey, true)
    }

    const alreadyCaptured = skills.includes(mission.id)
    const choices = [
        ...(mission.missionHref || mission.mapId
            ? [{ text: mission.destinationLabel || 'Start mission path', value: 'mission' }]
            : []),
        { text: 'Open final assignment', value: 'challenge' },
        ...(!alreadyCaptured ? [{ text: `I finished it — capture ${mission.skillName}`, value: 'capture' }] : []),
        { text: 'Not yet', value: 'stay' }
    ]

    const status = alreadyCaptured
        ? `${mission.skillName} is already in your Skill Case. You may revisit the mission or challenge.`
        : `${mission.title}\n${mission.summary}`
    const focusedStatus = focus
        ? `ACTIVE ROUTE ${focus.gameCode}: ${focus.title}\n${status}`
        : status
    const choice = await player.showChoices(focusedStatus, choices, {
        talkWith: event,
        fullWidth: true
    })

    if (choice?.value === 'mission' && mission.mapId) {
        await player.changeMap(mission.mapId)
        return
    }
    if (choice?.value === 'mission' && mission.missionHref) {
        player.emit('pc-eng.open-mission', { href: mission.missionHref })
        return
    }
    if (choice?.value === 'challenge') {
        player.emit('pc-eng.open-mission', { href: mission.href })
        return
    }
    if (choice?.value !== 'capture' || alreadyCaptured) {
        return
    }

    const updated = [...skills, mission.id]
    player.setVariable('PC_ENG_SKILLS', updated)
    emitSkillState(player)
    player.showNotification(`${mission.skillName} captured!`)

    if (mission.id === 'breadboard-bond') {
        await player.showText('Builder Badge earned. The eastern route is now open.', { fullWidth: true })
    } else if (mission.id === 'systems-forge') {
        await player.showText('Systems Badge earned. The first chapter is complete.', { fullWidth: true })
    } else {
        await player.showText(`${mission.skillName} joined your Skill Case. Find the next numbered trainer.`, { fullWidth: true })
    }
}
