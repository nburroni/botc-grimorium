import { EffectDefinition } from '../../types'
import { IntentHandler } from '../../../pipeline/types'
import { ExecuteIntent } from '../../../pipeline/types'
import { isAlive } from '../../../types'
import { getRole } from '../../../roles'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('mastermind_control', 'en', en)
registerEffectTranslations('mastermind_control', 'es', es)

const mastermindExecutionHandler: IntentHandler = {
  intentType: 'execute',
  priority: 22, // Observation tier, before minstrel
  appliesTo: (intent, effectPlayer, state) => {
    if (!isAlive(effectPlayer)) return false
    const exec = intent as ExecuteIntent
    const executedPlayer = state.players.find(p => p.id === exec.playerId)
    if (!executedPlayer) return false
    const executedRole = getRole(executedPlayer.roleId)
    if (executedRole?.team !== 'demon') return false
    // Not on "final day" — more than 3 alive players (after execution there'd be <=2)
    const aliveCount = state.players.filter(p => isAlive(p)).length
    return aliveCount > 3
  },
  handle: (_intent, effectPlayer, state) => {
    return {
      action: 'allow' as const,
      stateChanges: {
        entries: [{
          type: 'effect_added' as const,
          message: [{
            type: 'i18n' as const,
            key: 'effects.mastermind_control.history.activated',
            params: { player: effectPlayer.id },
          }],
          data: {
            effectId: 'mastermind_control',
            playerId: effectPlayer.id,
            action: 'mastermind_activated',
          },
        }],
        addEffects: {
          [effectPlayer.id]: [{
            type: 'mastermind_active',
            expiresAtRound: state.round + 2, // Lasts through the next day
          }],
        },
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'mastermind_control',
  icon: 'brain',
  defaultType: 'passive',
  handlers: [mastermindExecutionHandler],
}

export default definition
