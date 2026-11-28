import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-BREADBOARD', hitbox: { width: 32, height: 16 } })
export default class BreadboardGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '3 BUILD')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            label: '3 BUILD',
            title: 'Build and Debug',
            summary: 'Move from the diagram to a real circuit, test it, and repair one deliberate fault.',
            href: '../../../tej3-4/circuits/hands-on-circuit-stations.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
