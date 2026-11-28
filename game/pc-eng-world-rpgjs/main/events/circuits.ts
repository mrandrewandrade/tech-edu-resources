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
            id: 'loop-logic',
            prerequisite: 'breadboard-bond',
            label: '4 KVL + KCL',
            trainer: 'Crüe',
            title: 'Circuit Laws',
            story: 'A relay storm is splitting current across the junctions. Balance every loop and node before the protection system trips.',
            summary: 'Use voltage loops and current junctions to predict what the physical circuit should do.',
            skillName: 'Loop Logic',
            href: '../../../tej3-4/circuits/kirchhoffs-laws.html',
            missionHref: '../../../learning-worlds/pc-eng-realms.html?mission=circuit-foundry'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
