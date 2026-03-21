import { EffectDefinition } from '../../types'
import { IntentHandler } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'
import { hasEffect } from '../../../types'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('zombuul_undeath', 'en', en)
registerEffectTranslations('zombuul_undeath', 'es', es)

/**
 * Zombuul Undeath — prevents the first kill against the Zombuul.
 *
 * When the Zombuul would die for the first time, the kill is prevented
 * and the `zombuul_appeared_dead` marker is added. The Zombuul remains
 * mechanically alive (no `dead` effect) but appears dead to players.
 *
 * On subsequent kills (when `zombuul_appeared_dead` is already present),
 * the handler does not apply, so the kill goes through normally.
 *
 * Priority 8: before standard protection (10) so undeath is checked first.
 */
const zombuulUndeathHandler: IntentHandler = {
  intentType: 'kill',
  priority: 8,
  appliesTo: (intent, effectPlayer) => {
    return (
      intent.type === 'kill' &&
      intent.targetId === effectPlayer.id &&
      !hasEffect(effectPlayer, 'zombuul_appeared_dead')
    )
  },
  handle: (_intent, effectPlayer) => {
    return {
      action: 'prevent',
      reason: 'zombuul_undeath',
      stateChanges: {
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.zombuul.history.survivedDeath',
                params: {
                  player: effectPlayer.id,
                },
              },
            ],
            data: {
              action: 'zombuul_survived',
              playerId: effectPlayer.id,
              reason: 'zombuul_undeath',
            },
          },
        ],
        addEffects: {
          [effectPlayer.id]: [
            { type: 'zombuul_appeared_dead', expiresAt: 'never' },
          ],
        },
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'zombuul_undeath',
  icon: 'ghost',
  defaultType: 'passive',
  handlers: [zombuulUndeathHandler],
}

export default definition
