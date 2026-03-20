import { describe, it, expect, beforeEach, vi } from 'vitest'
import { KillIntent } from '../../../pipeline/types'
import {
  makePlayer,
  makeState,
  addEffectTo,
  makeGame,
  resetPlayerCounter,
} from '../../../__tests__/helpers'
import { EffectDefinition, EffectId } from '../../types'

// Mock getEffect so test effects are resolved
const testEffects: Record<string, EffectDefinition> = {}

vi.mock('../../../effects', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>
  return {
    ...actual,
    getEffect: (effectId: string) => {
      if (testEffects[effectId]) return testEffects[effectId]
      return (
        actual.getEffect as (id: string) => EffectDefinition | undefined
      )(effectId)
    },
  }
})

import { getEffect } from '../../../effects'
import definition, { _setGetEffect } from '.'

// Inject the mocked getEffect into tea-lady-protection so its inline
// perceiveAlignment() can resolve test effects.
_setGetEffect(getEffect)

beforeEach(() => {
  resetPlayerCounter()
  // Clear test effects
  for (const key of Object.keys(testEffects)) {
    delete testEffects[key]
  }
})

describe('Tea Lady Protection effect', () => {
  const handler = definition.handlers![0]

  // ================================================================
  // HANDLER — APPLIES TO
  // ================================================================

  describe('appliesTo', () => {
    it('applies when killing a good neighbor and both neighbors are good', () => {
      const teaLady = addEffectTo(
        makePlayer({ id: 'tl', roleId: 'tea-lady' }),
        'tea_lady_protection',
      )
      const leftNeighbor = makePlayer({ id: 'left', roleId: 'villager' })
      const rightNeighbor = makePlayer({ id: 'right', roleId: 'villager' })
      // Seating order: left, teaLady, right
      const state = makeState({
        players: [leftNeighbor, teaLady, rightNeighbor],
      })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'demon',
        targetId: 'right',
        cause: 'demon',
      }

      expect(handler.appliesTo(intent, teaLady, state)).toBe(true)
    })

    it('does not apply when one neighbor is evil', () => {
      const teaLady = addEffectTo(
        makePlayer({ id: 'tl', roleId: 'tea-lady' }),
        'tea_lady_protection',
      )
      const leftNeighbor = makePlayer({ id: 'left', roleId: 'imp' })
      const rightNeighbor = makePlayer({ id: 'right', roleId: 'villager' })
      const state = makeState({
        players: [leftNeighbor, teaLady, rightNeighbor],
      })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'demon',
        targetId: 'right',
        cause: 'demon',
      }

      expect(handler.appliesTo(intent, teaLady, state)).toBe(false)
    })

    it('does not apply when target is not a neighbor', () => {
      const teaLady = addEffectTo(
        makePlayer({ id: 'tl', roleId: 'tea-lady' }),
        'tea_lady_protection',
      )
      const leftNeighbor = makePlayer({ id: 'left', roleId: 'villager' })
      const rightNeighbor = makePlayer({ id: 'right', roleId: 'villager' })
      const farPlayer = makePlayer({ id: 'far', roleId: 'villager' })
      const state = makeState({
        players: [leftNeighbor, teaLady, rightNeighbor, farPlayer],
      })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'demon',
        targetId: 'far',
        cause: 'demon',
      }

      expect(handler.appliesTo(intent, teaLady, state)).toBe(false)
    })

    it('uses perceive() for alignment checks', () => {
      // Create an effect that makes a good player perceive as evil
      testEffects['appears_evil'] = {
        id: 'appears_evil' as EffectId,
        icon: 'user',
        perceptionModifiers: [
          {
            context: 'alignment',
            modify: (p) => ({ ...p, alignment: 'evil' }),
          },
        ],
      }

      const teaLady = addEffectTo(
        makePlayer({ id: 'tl', roleId: 'tea-lady' }),
        'tea_lady_protection',
      )
      // Left neighbor appears evil via perception modifier
      const leftNeighbor = addEffectTo(
        makePlayer({ id: 'left', roleId: 'villager' }),
        'appears_evil',
      )
      const rightNeighbor = makePlayer({ id: 'right', roleId: 'villager' })
      const state = makeState({
        players: [leftNeighbor, teaLady, rightNeighbor],
      })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'demon',
        targetId: 'right',
        cause: 'demon',
      }

      // Should NOT apply because left neighbor perceives as evil
      expect(handler.appliesTo(intent, teaLady, state)).toBe(false)
    })
  })

  // ================================================================
  // HANDLER — PREVENTION
  // ================================================================

  describe('handle', () => {
    it('prevents the kill with reason tea_lady_protection', () => {
      const teaLady = addEffectTo(
        makePlayer({ id: 'tl', roleId: 'tea-lady' }),
        'tea_lady_protection',
      )
      const leftNeighbor = makePlayer({ id: 'left', roleId: 'villager' })
      const rightNeighbor = makePlayer({ id: 'right', roleId: 'villager' })
      const state = makeState({
        players: [leftNeighbor, teaLady, rightNeighbor],
      })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'demon',
        targetId: 'right',
        cause: 'demon',
      }

      const result = handler.handle(intent, teaLady, state, game)
      expect(result.action).toBe('prevent')
      if (result.action === 'prevent') {
        expect(result.reason).toBe('tea_lady_protection')
      }
    })
  })
})
