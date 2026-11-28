import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-CIRCUITS', hitbox: { width: 32, height: 16 } })
export default class CircuitsGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '4 KVL + KCL')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            label: '4 KVL + KCL',
            title: 'Circuit Laws',
            summary: 'Use voltage loops and current junctions to predict what the physical circuit should do.',
            href: '../../../tej3-4/circuits/kirchhoffs-laws.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
