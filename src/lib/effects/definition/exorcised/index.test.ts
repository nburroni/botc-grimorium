import { describe, it, expect, beforeEach } from 'vitest'
import definition from '.'
import {
  makePlayer,
  makeState,
  addEffectTo,
  resetPlayerCounter,
} from '../../../__tests__/helpers'
import { getNextStep, getNightRolesStatus } from '../../../game'
import { Game, generateId, GameState } from '../../../types'

beforeEach(() => resetPlayerCounter())

describe('Exorcised effect', () => {
  it('has preventsNightWake set to true', () => {
    expect(definition.preventsNightWake).toBe(true)
  })

  it('has no handlers (marker effect)', () => {
    expect(definition.handlers).toBeUndefined()
  })

  // ================================================================
  // INTEGRATION — preventsNightWake skips exorcised players
  // ================================================================

  describe('preventsNightWake integration', () => {
    function makeNightGame(state: GameState): Game {
      return {
        id: generateId(),
        name: 'Test Game',
        scriptId: 'custom',
        createdAt: Date.now(),
        history: [
          {
            id: generateId(),
            timestamp: Date.now(),
            type: 'game_created',
            message: [{ type: 'i18n', key: 'test' }],
            data: {},
            stateAfter: { ...state, phase: 'setup', round: 0 },
          },
          {
            id: generateId(),
            timestamp: Date.now(),
            type: 'night_started',
            message: [{ type: 'i18n', key: 'test' }],
            data: {},
            stateAfter: state,
          },
        ],
      }
    }

    it('getNextStep skips exorcised players', () => {
      // Create a player with a role that wakes at night (imp, nightOrder: 50)
      const demon = addEffectTo(
        makePlayer({ id: 'demon1', roleId: 'imp' }),
        'exorcised',
        {},
        'end_of_night',
      )
      // Need 3+ players so the game doesn't trigger evil-wins (2 alive = evil win)
      const v1 = makePlayer({ id: 'v1', roleId: 'villager' })
      const v2 = makePlayer({ id: 'v2', roleId: 'villager' })
      const v3 = makePlayer({ id: 'v3', roleId: 'villager' })
      const state = makeState({
        phase: 'night',
        round: 2,
        players: [demon, v1, v2, v3],
      })
      const game = makeNightGame(state)

      const step = getNextStep(game)
      // The imp should be skipped due to exorcised effect
      expect(step.type).toBe('night_action_skip')
    })

    it('getNightRolesStatus excludes exorcised players', () => {
      const demon = addEffectTo(
        makePlayer({ id: 'demon1', roleId: 'imp' }),
        'exorcised',
        {},
        'end_of_night',
      )
      const v1 = makePlayer({ id: 'v1', roleId: 'villager' })
      const v2 = makePlayer({ id: 'v2', roleId: 'villager' })
      const v3 = makePlayer({ id: 'v3', roleId: 'villager' })
      const state = makeState({
        phase: 'night',
        round: 2,
        players: [demon, v1, v2, v3],
      })
      const game = makeNightGame(state)

      const statuses = getNightRolesStatus(game)
      // The exorcised imp should NOT appear in the status list
      const impStatus = statuses.find((s) => s.roleId === 'imp')
      expect(impStatus).toBeUndefined()
    })
  })
})
