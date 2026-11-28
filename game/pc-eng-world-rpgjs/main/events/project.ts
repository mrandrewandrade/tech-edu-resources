import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-PROJECT', hitbox: { width: 32, height: 16 } })
export default class ProjectGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '6 PROJECT')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            id: 'systems-forge',
            prerequisite: 'terminal-pulse',
            label: '6 PROJECT',
            trainer: 'The Foundry Keeper',
            title: 'Choose a Project',
            story: 'The Foundry core is under attack. Combine your captured skills into one working system before the final shutdown.',
            summary: 'Combine circuits, a controller, sensors or outputs into something useful and document what you learned.',
            skillName: 'Systems Forge',
            href: '../../../tej3-4/capstone/projects/student-choice-project.html',
            realmHref: '../../../learning-worlds/pc-eng-realms.html?mission=region-foundry'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
