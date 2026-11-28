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
            label: '1 START',
            title: 'Start Here',
            summary: 'Learn the safety rules, the basic quantities, and how this world works.',
            href: '../../../tej3-4/02-basic-electronics/index.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
