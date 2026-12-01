import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { activeMissionSelection, offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-PROJECT', hitbox: { width: 32, height: 16 } })
export default class ProjectGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '6 PROJECT')
    }

    async onAction(player: RpgPlayer) {
        const focus = activeMissionSelection(player)
        const stampRoute = focus && ['tas-parametric-stamp', 'tas-original-stamp', 'stamp-forge'].includes(focus.id)
            ? '../../../learning-worlds/pc-eng-realms.html?mission=stamp-forge'
            : undefined
        await offerMission(this, player, {
            id: 'systems-forge',
            ...(focus ? {} : { prerequisite: 'terminal-pulse' as const }),
            label: '6 PROJECT',
            trainer: 'The Foundry Keeper',
            title: focus ? `Open ${focus.title}` : 'Choose a Project',
            story: focus
                ? `The Foundry has decoded mission ${focus.gameCode}. Follow the active route, complete ${focus.title}, and return with portfolio evidence.`
                : 'The Foundry core is under attack. Combine your captured skills into one working system before the final shutdown.',
            summary: focus?.summary || 'Combine circuits, a controller, sensors or outputs into something useful and document what you learned.',
            skillName: 'Systems Forge',
            href: focus?.href || '../../../tej3-4/capstone/projects/student-choice-project.html',
            destinationLabel: stampRoute ? 'Start the Stamp Forge path' : (focus ? `Open ${focus.title}` : 'Enter the Foundry'),
            ...(stampRoute ? { missionHref: stampRoute } : focus ? {} : { mapId: 'foundry' })
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
