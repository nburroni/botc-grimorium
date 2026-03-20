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

describe('Pacifist Mercy effect', () => {
  const handler = definition.handlers![0]

  // ================================================================
  // HANDLER — APPLIES TO
  // ================================================================

  describe('appliesTo', () => {
    it('applies when executing a good player (townsfolk)', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'villager' })
      const state = makeState({ players: [pacifist, target] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      expect(handler.appliesTo(intent, pacifist, state)).toBe(true)
    })

    it('applies when executing an outsider', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'saint' })
      const state = makeState({ players: [pacifist, target] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      expect(handler.appliesTo(intent, pacifist, state)).toBe(true)
    })

    it('does not apply when executing an evil player', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'imp' })
      const state = makeState({ players: [pacifist, target] })
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      expect(handler.appliesTo(intent, pacifist, state)).toBe(false)
    })
  })

  // ================================================================
  // HANDLER — REQUEST UI
  // ================================================================

  describe('handle', () => {
    it('returns request_ui for narrator decision', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'villager' })
      const state = makeState({ players: [pacifist, target] })
      const game = makeGame(state)
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      const result = handler.handle(intent, pacifist, state, game)
      expect(result.action).toBe('request_ui')
    })

    it('resume with true prevents execution', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'villager' })
      const state = makeState({ players: [pacifist, target] })
      const game = makeGame(state)
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      const result = handler.handle(intent, pacifist, state, game)
      if (result.action === 'request_ui') {
        const resumed = result.resume(true)
        expect(resumed.action).toBe('prevent')
        if (resumed.action === 'prevent') {
          expect(resumed.reason).toBe('pacifist_mercy')
        }
      }
    })

    it('resume with false allows execution', () => {
      const pacifist = addEffectTo(
        makePlayer({ id: 'pac', roleId: 'pacifist' }),
        'pacifist_mercy',
      )
      const target = makePlayer({ id: 'target', roleId: 'villager' })
      const state = makeState({ players: [pacifist, target] })
      const game = makeGame(state)
      const intent: ExecuteIntent = {
        type: 'execute',
        playerId: 'target',
        cause: 'vote',
      }

      const result = handler.handle(intent, pacifist, state, game)
      if (result.action === 'request_ui') {
        const resumed = result.resume(false)
        expect(resumed.action).toBe('allow')
      }
    })
  })
})
