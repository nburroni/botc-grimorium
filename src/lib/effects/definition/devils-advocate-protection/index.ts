import { EffectDefinition } from '../../types'
import { IntentHandler, ExecuteIntent } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('devils_advocate_protection', 'en', en)
registerEffectTranslations('devils_advocate_protection', 'es', es)

const executeHandler: IntentHandler = {
  intentType: 'execute',
  priority: 5,
  appliesTo: (intent, effectPlayer) => {
    return intent.type === 'execute' && (intent as ExecuteIntent).playerId === effectPlayer.id
  },
  handle: (intent, _effectPlayer) => {
    const execute = intent as ExecuteIntent
    return {
      action: 'prevent',
      reason: 'devils_advocate_protection',
      stateChanges: {
        entries: [
          {
            type: 'execution',
            message: [
              {
                type: 'i18n',
                key: 'effects.devils_advocate_protection.history.protected',
                params: {
                  player: execute.playerId,
                },
              },
            ],
            data: {
              action: 'execution_prevented',
              playerId: execute.playerId,
              reason: 'devils_advocate_protection',
            },
          },
        ],
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'devils_advocate_protection',
  icon: 'scale',
  defaultType: 'buff',
  handlers: [executeHandler],
}

export default definition
