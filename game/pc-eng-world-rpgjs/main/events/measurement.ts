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
            id: 'ohm-sense',
            prerequisite: 'circuit-sight',
            label: '2 MEASURE',
            trainer: 'Andraoid',
            title: 'Measure Resistance',
            story: 'The resistor archive is broadcasting false values. Use colour bands and a meter to identify the corrupted components.',
            summary: 'Use the multimeter correctly, read resistor bands, and compare expected and measured values.',
            skillName: 'Ohm Sense',
            href: '../../../tej3-4/02-basic-electronics/03-ohms-law.html',
            missionHref: '../../../learning-worlds/pc-eng-realms.html?mission=region-signal-station'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
