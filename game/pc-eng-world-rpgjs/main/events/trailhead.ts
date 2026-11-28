import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-TRAILHEAD', hitbox: { width: 32, height: 16 } })
export default class TrailheadGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '1 START')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            id: 'circuit-sight',
            label: '1 START',
            trainer: 'Vale',
            title: 'Start Here',
            story: 'A surge erased the labels from the outer grid. Restore the basic circuit map before the signal spreads.',
            summary: 'Learn the safety rules, the basic quantities, and how this world works.',
            skillName: 'Circuit Sight',
            href: '../../../tej3-4/02-basic-electronics/index.html',
            missionHref: '../../../learning-worlds/pc-eng-realms.html?mission=region-trailhead'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
