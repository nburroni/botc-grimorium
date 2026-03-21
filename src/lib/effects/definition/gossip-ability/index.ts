import { EffectDefinition } from '../../types'
import { DayActionDefinition } from '../../../pipeline/types'
import { isAlive, hasEffect } from '../../../types'
import { GossipStatementScreen } from '../../../../components/screens/GossipStatementScreen'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('gossip_ability', 'en', en)
registerEffectTranslations('gossip_ability', 'es', es)

const gossipDayAction: DayActionDefinition = {
  id: 'gossip_statement',
  icon: 'messageCircle',
  getLabel: (t) => t.game.gossipAction,
  getDescription: (t) => t.game.gossipActionDescription,
  condition: (player) => {
    // Available when alive and no pending kill (hasn't made statement today)
    return isAlive(player) && !hasEffect(player, 'gossip_kill_pending')
  },
  ActionComponent: GossipStatementScreen,
}

const definition: EffectDefinition = {
  id: 'gossip_ability',
  icon: 'messageCircle',
  defaultType: 'buff',
  dayActions: [gossipDayAction],
}

export default definition
