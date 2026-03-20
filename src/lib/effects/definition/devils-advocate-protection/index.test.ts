import { describe, it, expect, beforeEach } from 'vitest'
import definition from '.'
import { ExecuteIntent } from '../../../pipeline/types'
import {
  makePlayer,
  makeState,
  addEffectTo,
  makeGame,
  resetPlayerCounter,
} from '../../../__tests__/helpers'

beforeEach(() => resetPlayerCounter())

describe("Devil's Advocate Protection effect", () => {
  const handler = definition.handlers![0]

  // ================================================================
  // HANDLER — APPLIES TO
  // ================================================================

  describe('appliesTo', () => {
    it('applies when the protected player is being executed', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'villager' }),
        'devils_advocate_protection',
      )
      const state = makeState({ players: [player] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p1',
        cause: 'vote',
      }

      expect(handler.appliesTo(intent, player, state)).toBe(true)
    })

    it('does not apply when a different player is being executed', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'villager' }),
        'devils_advocate_protection',
      )
      const state = makeState({ players: [player] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p2',
        cause: 'vote',
      }

      expect(handler.appliesTo(intent, player, state)).toBe(false)
    })
  })

  // ================================================================
  // HANDLER — PREVENTION
  // ================================================================

  describe('handle', () => {
    it('prevents the execution', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'villager' }),
        'devils_advocate_protection',
      )
      const state = makeState({ players: [player] })
      const game = makeGame(state)
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p1',
        cause: 'vote',
      }

      const result = handler.handle(intent, player, state, game)
      expect(result.action).toBe('prevent')
      if (result.action === 'prevent') {
        expect(result.reason).toBe('devils_advocate_protection')
      }
    })
  })
})
