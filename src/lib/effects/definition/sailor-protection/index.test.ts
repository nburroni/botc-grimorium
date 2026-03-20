import { describe, it, expect, beforeEach } from 'vitest'
import definition from '.'
import { KillIntent } from '../../../pipeline/types'
import {
  makePlayer,
  makeState,
  addEffectTo,
  makeGame,
  resetPlayerCounter,
} from '../../../__tests__/helpers'

beforeEach(() => resetPlayerCounter())

describe('Sailor Protection effect', () => {
  const handler = definition.handlers![0]

  // ================================================================
  // HANDLER — APPLIES TO
  // ================================================================

  describe('appliesTo', () => {
    it('applies when the kill targets the sailor', () => {
      const sailor = addEffectTo(
        makePlayer({ id: 'p2', roleId: 'sailor' }),
        'sailor_protection',
      )
      const state = makeState({ players: [sailor] })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p1',
        targetId: 'p2',
        cause: 'demon',
      }

      expect(handler.appliesTo(intent, sailor, state)).toBe(true)
    })

    it('does not apply when the kill targets a different player', () => {
      const sailor = addEffectTo(
        makePlayer({ id: 'p2', roleId: 'sailor' }),
        'sailor_protection',
      )
      const state = makeState({ players: [sailor] })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p1',
        targetId: 'p3',
        cause: 'demon',
      }

      expect(handler.appliesTo(intent, sailor, state)).toBe(false)
    })
  })

  // ================================================================
  // HANDLER — PREVENTION
  // ================================================================

  describe('handle', () => {
    it('prevents the kill', () => {
      const sailor = addEffectTo(
        makePlayer({ id: 'p2', roleId: 'sailor' }),
        'sailor_protection',
      )
      const state = makeState({ players: [sailor] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p1',
        targetId: 'p2',
        cause: 'demon',
      }

      const result = handler.handle(intent, sailor, state, game)
      expect(result.action).toBe('prevent')
    })

    it("provides reason 'sailor_protection'", () => {
      const sailor = addEffectTo(
        makePlayer({ id: 'p2', roleId: 'sailor' }),
        'sailor_protection',
      )
      const state = makeState({ players: [sailor] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p1',
        targetId: 'p2',
        cause: 'demon',
      }

      const result = handler.handle(intent, sailor, state, game)
      if (result.action === 'prevent') {
        expect(result.reason).toBe('sailor_protection')
      }
    })

    it('generates a history entry about the failed kill', () => {
      const sailor = addEffectTo(
        makePlayer({ id: 'p2', roleId: 'sailor' }),
        'sailor_protection',
      )
      const state = makeState({ players: [sailor] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p1',
        targetId: 'p2',
        cause: 'demon',
      }

      const result = handler.handle(intent, sailor, state, game)
      if (result.action === 'prevent') {
        expect(result.stateChanges?.entries).toHaveLength(1)
        expect(result.stateChanges!.entries![0].data.reason).toBe(
          'sailor_protection',
        )
        expect(result.stateChanges!.entries![0].data.targetId).toBe('p2')
      }
    })
  })
})
