import { Components, RpgEvent, RpgPlayer } from '@rpgjs/server'

export interface MissionGuideSpec {
    label: string
    title: string
    summary: string
    href: string
}

export function setMissionLabel(event: RpgEvent, label: string) {
    event.setComponentsTop(Components.text(label), {
        width: 128
    })
}

export async function offerMission(event: RpgEvent, player: RpgPlayer, mission: MissionGuideSpec) {
    const choice = await player.showChoices(`${mission.title}\n${mission.summary}`, [
        { text: 'Open mission', value: 'open' },
        { text: 'Keep exploring', value: 'stay' }
    ], {
        talkWith: event,
        fullWidth: true
    })

    if (choice?.value === 'open') {
        player.emit('pc-eng.open-mission', { href: mission.href })
    }
}
