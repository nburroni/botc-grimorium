import { describe, it, expect } from 'vitest'
import {
  wasAnyoneExecutedToday,
  didAnyoneDieToday,
  getExecutedPlayerToday,
  wasPlayerExecuted,
} from '../game'
import { makePlayer, makeState, makeGameWithHistory } from './helpers'

describe('History Query Utilities', () => {
  describe('wasAnyoneExecutedToday', () => {
    it('returns false when no execution happened', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 1, phase: 'day' })
      const game = makeGameWithHistory(
        [{ type: 'day_started', data: {} }],
        state,
      )
      expect(wasAnyoneExecutedToday(game)).toBe(false)
    })

    it('returns true after an execution', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 1, phase: 'day' })
      const game = makeGameWithHistory(
        [
          { type: 'day_started', data: {} },
          { type: 'execution', data: { playerId: 'p1' } },
        ],
        state,
      )
      expect(wasAnyoneExecutedToday(game)).toBe(true)
    })
  })

  describe('getExecutedPlayerToday', () => {
    it('returns the executed player', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 1, phase: 'day' })
      const game = makeGameWithHistory(
        [
          { type: 'day_started', data: {} },
          { type: 'execution', data: { playerId: 'p1' } },
        ],
        state,
      )
      const result = getExecutedPlayerToday(game)
      expect(result?.id).toBe('p1')
    })

    it('returns null when no execution', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 1, phase: 'day' })
      const game = makeGameWithHistory(
        [{ type: 'day_started', data: {} }],
        state,
      )
      expect(getExecutedPlayerToday(game)).toBeNull()
    })
  })

  describe('wasPlayerExecuted', () => {
    it('returns true if the player was executed at any point', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 2, phase: 'day' })
      const game = makeGameWithHistory(
        [
          { type: 'day_started', data: {} },
          { type: 'execution', data: { playerId: 'p1' } },
          { type: 'day_started', data: {} },
        ],
        state,
      )
      expect(wasPlayerExecuted(game, 'p1')).toBe(true)
    })

    it('returns false if the player was never executed', () => {
      const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
      const state = makeState({ players: [p1], round: 1, phase: 'day' })
      const game = makeGameWithHistory(
        [{ type: 'day_started', data: {} }],
        state,
      )
      expect(wasPlayerExecuted(game, 'p1')).toBe(false)
    })
  })
})
