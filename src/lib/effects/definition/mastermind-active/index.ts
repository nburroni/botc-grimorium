import { EffectDefinition } from '../../types'
import { WinConditionCheck } from '../../../pipeline/types'
import { getRole } from '../../../roles'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('mastermind_active', 'en', en)
registerEffectTranslations('mastermind_active', 'es', es)

const mastermindWinCondition: WinConditionCheck = {
  trigger: 'after_execution',
  suppressesCoreWin: true,
  check: (state, game) => {
    // Find the most recent execution in history
    const lastExecution = [...game.history].reverse().find(e => e.type === 'execution')
    if (!lastExecution) return null
    const executedPlayerId = lastExecution.data.playerId as string
    const executedPlayer = state.players.find(p => p.id === executedPlayerId)
    if (!executedPlayer) return null
    const executedRole = getRole(executedPlayer.roleId)
    if (!executedRole) return null
    // If a good player was executed, evil wins
    if (executedRole.team === 'townsfolk' || executedRole.team === 'outsider') {
      return 'demon'
    }
    return null
  },
}

// This win condition just suppresses core win without checking anything else
// It ensures "all demons dead" doesn't trigger while mastermind_active exists
const suppressionCondition: WinConditionCheck = {
  trigger: 'after_state_change',
  suppressesCoreWin: true,
  check: () => null,
}

const definition: EffectDefinition = {
  id: 'mastermind_active',
  icon: 'brain',
  defaultType: 'pending',
  winConditions: [mastermindWinCondition, suppressionCondition],
}

export default definition
