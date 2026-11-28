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
            label: '6 PROJECT',
            title: 'Choose a Project',
            summary: 'Combine circuits, a controller, sensors or outputs into something useful and document what you learned.',
            href: '../../../tej3-4/capstone/projects/student-choice-project.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
