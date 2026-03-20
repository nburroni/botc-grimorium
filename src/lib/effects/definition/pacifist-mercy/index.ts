import { EffectDefinition } from '../../types'
import { IntentHandler, ExecuteIntent } from '../../../pipeline/types'
import { getRole } from '../../../roles'
import { PacifistMercyUI } from '../../../../components/items/PacifistMercyUI'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('pacifist_mercy', 'en', en)
registerEffectTranslations('pacifist_mercy', 'es', es)

const pacifistHandler: IntentHandler = {
  intentType: 'execute',
  priority: 8,
  appliesTo: (intent, _effectPlayer, state) => {
    if (intent.type !== 'execute') return false
    const execute = intent as ExecuteIntent

    // Find the target player
    const target = state.players.find((p) => p.id === execute.playerId)
    if (!target) return false

    // Check if the target is a good player (townsfolk or outsider)
    const role = getRole(target.roleId)
    if (!role) return false

    return role.team === 'townsfolk' || role.team === 'outsider'
  },
  handle: (intent, effectPlayer) => {
    const execute = intent as ExecuteIntent
    return {
      action: 'request_ui',
      UIComponent: PacifistMercyUI,
      resume: (choice: unknown) => {
        const save = choice as boolean

        if (save) {
          return {
            action: 'prevent',
            reason: 'pacifist_mercy',
            stateChanges: {
              entries: [
                {
                  type: 'execution',
                  message: [
                    {
                      type: 'i18n',
                      key: 'effects.pacifist_mercy.history.saved',
                      params: {
                        player: execute.playerId,
                        pacifist: effectPlayer.id,
                      },
                    },
                  ],
                  data: {
                    action: 'execution_prevented',
                    playerId: execute.playerId,
                    reason: 'pacifist_mercy',
                    pacifistId: effectPlayer.id,
                  },
                },
              ],
            },
          }
        }

        return { action: 'allow' }
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'pacifist_mercy',
  icon: 'bird',
  defaultType: 'passive',
  handlers: [pacifistHandler],
}

export default definition
