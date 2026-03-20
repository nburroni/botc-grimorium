import { EffectDefinition } from '../../types'
import { IntentHandler, KillIntent } from '../../../pipeline/types'
import { getAliveNeighbors } from '../../../types'
import { getRole } from '../../../roles'
import { isEvilTeam } from '../../../teams'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('tea_lady_protection', 'en', en)
registerEffectTranslations('tea_lady_protection', 'es', es)

/**
 * Lazily loaded reference to getEffect.
 * We avoid a top-level import from `../../../effects` to prevent a circular
 * module dependency (effects/index -> tea-lady-protection -> effects/index)
 * that disrupts Vitest mocking in other test files.
 *
 * Instead, we allow the parent module (effects/index.ts) to inject the
 * function after it finishes initializing via `_setGetEffect()`.
 */
let _getEffect: ((id: string) => import('../../types').EffectDefinition | undefined) | null = null

/** @internal Called by the effects registry to inject getEffect after init. */
export function _setGetEffect(fn: typeof _getEffect): void {
  _getEffect = fn
}

/**
 * Inline perception check for alignment only.
 * Reproduces the perceive() logic scoped to alignment context,
 * which is all the Tea Lady needs.
 */
function perceiveAlignment(
  targetPlayer: { roleId: string; effects: Array<{ type: string; data?: Record<string, unknown> }> },
  observerPlayer: { roleId: string; effects: Array<{ type: string; data?: Record<string, unknown> }> },
  state: Parameters<IntentHandler['appliesTo']>[2],
): 'good' | 'evil' {
  const role = getRole(targetPlayer.roleId)
  const team = role?.team ?? 'townsfolk'
  let alignment: 'good' | 'evil' = isEvilTeam(team) ? 'evil' : 'good'

  if (!_getEffect) return alignment

  // Apply perception modifiers from target's effects
  for (const effectInstance of targetPlayer.effects) {
    const effectDef = _getEffect(effectInstance.type)
    if (!effectDef?.perceptionModifiers) continue

    for (const modifier of effectDef.perceptionModifiers) {
      const contexts = Array.isArray(modifier.context) ? modifier.context : [modifier.context]
      if (!contexts.includes('alignment')) continue
      if (modifier.observerRoles && !modifier.observerRoles.includes(observerPlayer.roleId)) continue

      const perception = modifier.modify(
        { roleId: targetPlayer.roleId, team, alignment },
        targetPlayer as any,
        observerPlayer as any,
        state,
        effectInstance.data,
      )
      alignment = perception.alignment
    }
  }

  return alignment
}

const teaLadyHandler: IntentHandler = {
  intentType: 'kill',
  priority: 10,
  appliesTo: (intent, effectPlayer, state) => {
    if (intent.type !== 'kill') return false
    const kill = intent as KillIntent

    // Find the target player
    const target = state.players.find((p) => p.id === kill.targetId)
    if (!target) return false

    // Get alive neighbors of the Tea Lady
    const [left, right] = getAliveNeighbors(state, effectPlayer.id)
    if (!left || !right) return false

    // Check if the target is one of the Tea Lady's alive neighbors
    const isNeighbor = target.id === left.id || target.id === right.id
    if (!isNeighbor) return false

    // Check if BOTH neighbors are perceived as good
    const leftAlignment = perceiveAlignment(left, effectPlayer, state)
    const rightAlignment = perceiveAlignment(right, effectPlayer, state)

    return leftAlignment === 'good' && rightAlignment === 'good'
  },
  handle: (_intent, effectPlayer) => {
    return {
      action: 'prevent',
      reason: 'tea_lady_protection',
      stateChanges: {
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'effects.tea_lady_protection.history.protected',
                params: {
                  teaLady: effectPlayer.id,
                },
              },
            ],
            data: {
              action: 'kill_failed',
              reason: 'tea_lady_protection',
              teaLadyId: effectPlayer.id,
            },
          },
        ],
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'tea_lady_protection',
  icon: 'flower',
  defaultType: 'buff',
  handlers: [teaLadyHandler],
}

export default definition
