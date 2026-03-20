import { describe, it, expect, beforeEach } from 'vitest'
import definition from '.'
import { KillIntent, ExecuteIntent } from '../../../pipeline/types'
import { resolveIntent } from '../../../pipeline'
import {
  makePlayer,
  makeState,
  addEffectTo,
  makeGame,
  resetPlayerCounter,
} from '../../../__tests__/helpers'

beforeEach(() => resetPlayerCounter())

describe('Fool Protection effect', () => {
  const killHandler = definition.handlers![0]
  const executeHandler = definition.handlers![1]

  // ================================================================
  // KILL HANDLER — APPLIES TO
  // ================================================================

  describe('kill handler appliesTo', () => {
    it('applies when the kill targets the protected player', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p2',
        targetId: 'p1',
        cause: 'demon',
      }

      expect(killHandler.appliesTo(intent, player, state)).toBe(true)
    })

    it('does not apply when the kill targets a different player', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p2',
        targetId: 'p3',
        cause: 'demon',
      }

      expect(killHandler.appliesTo(intent, player, state)).toBe(false)
    })
  })

  // ================================================================
  // KILL HANDLER — PREVENTION
  // ================================================================

  describe('kill handler handle', () => {
    it('prevents the first kill and removes fool_protection', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p2',
        targetId: 'p1',
        cause: 'demon',
      }

      const result = killHandler.handle(intent, player, state, game)
      expect(result.action).toBe('prevent')
      if (result.action === 'prevent') {
        expect(result.stateChanges?.removeEffects).toEqual({
          p1: ['fool_protection'],
        })
      }
    })
  })

  // ================================================================
  // EXECUTE HANDLER — APPLIES TO
  // ================================================================

  describe('execute handler appliesTo', () => {
    it('applies when the execution targets the protected player', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p1',
        cause: 'vote',
      }

      expect(executeHandler.appliesTo(intent, player, state)).toBe(true)
    })

    it('does not apply when the execution targets a different player', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p3',
        cause: 'vote',
      }

      expect(executeHandler.appliesTo(intent, player, state)).toBe(false)
    })
  })

  // ================================================================
  // EXECUTE HANDLER — PREVENTION
  // ================================================================

  describe('execute handler handle', () => {
    it('prevents execution and removes fool_protection', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const state = makeState({ players: [player] })
      const game = makeGame(state)
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'p1',
        cause: 'vote',
      }

      const result = executeHandler.handle(intent, player, state, game)
      expect(result.action).toBe('prevent')
      if (result.action === 'prevent') {
        expect(result.stateChanges?.removeEffects).toEqual({
          p1: ['fool_protection'],
        })
      }
    })
  })

  // ================================================================
  // PIPELINE INTEGRATION
  // ================================================================

  describe('pipeline integration', () => {
    it('does not prevent kills after protection is consumed', () => {
      // Player WITHOUT fool_protection (already used)
      const player = makePlayer({ id: 'p1', roleId: 'fool' })
      const killer = makePlayer({ id: 'p2', roleId: 'imp' })
      const state = makeState({ players: [player, killer] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p2',
        targetId: 'p1',
        cause: 'demon',
      }

      const result = resolveIntent(intent, state, game)
      expect(result.type).toBe('resolved')
    })

    it('is bypassed by force kills', () => {
      const player = addEffectTo(
        makePlayer({ id: 'p1', roleId: 'fool' }),
        'fool_protection',
      )
      const killer = makePlayer({ id: 'p2', roleId: 'imp' })
      const state = makeState({ players: [player, killer] })
      const game = makeGame(state)
      const intent: KillIntent = {
        type: 'kill',
        sourceId: 'p2',
        targetId: 'p1',
        cause: 'demon',
        force: true,
      }

      const result = resolveIntent(intent, state, game)
      expect(result.type).toBe('resolved')
    })
  })
})
