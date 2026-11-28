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
            id: 'breadboard-bond',
            prerequisite: 'ohm-sense',
            label: '3 BUILD',
            trainer: 'Drew',
            title: 'Build and Debug',
            story: 'A fault has trapped the Workshop crew. Build the circuit, locate the bad connection, and bring the workbench back online.',
            summary: 'Move from the diagram to a real circuit, test it, and repair one deliberate fault.',
            skillName: 'Breadboard Bond',
            href: '../../../tej3-4/circuits/hands-on-circuit-stations.html',
            missionHref: '../../../learning-worlds/pc-eng-realms.html?mission=region-workshop'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
