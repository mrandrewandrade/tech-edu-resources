import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-MEASURE', hitbox: { width: 32, height: 16 } })
export default class MeasurementGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '2 MEASURE')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            label: '2 MEASURE',
            title: 'Measure Resistance',
            summary: 'Use the multimeter correctly, read resistor bands, and compare expected and measured values.',
            href: '../../../tej3-4/02-basic-electronics/03-ohms-law.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
