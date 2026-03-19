import { describe, it, expect } from 'vitest'
import { startNight } from '../game'
import { makePlayer, makeState, makeGame } from './helpers'
import { getCurrentState } from '../types'

describe('Round-Based Effect Expiry', () => {
  it('expires effects when round reaches expiresAtRound during night transition', () => {
    const player = makePlayer({ id: 'p1', roleId: 'villager' })
    player.effects.push({
      id: 'test-1',
      type: 'poisoned',
      expiresAtRound: 3,
    })
    const state = makeState({ players: [player], round: 2, phase: 'day' })
    const game = makeGame(state)

    // Starting night increments round to 3 and expires effects
    const updatedGame = startNight(game)
    const newState = getCurrentState(updatedGame)
    const p = newState.players.find(p => p.id === 'p1')!
    expect(p.effects.filter(e => e.type === 'poisoned')).toHaveLength(0)
  })

  it('keeps effects when round has not reached expiresAtRound', () => {
    const player = makePlayer({ id: 'p1', roleId: 'villager' })
    player.effects.push({
      id: 'test-1',
      type: 'poisoned',
      expiresAtRound: 4,
    })
    const state = makeState({ players: [player], round: 2, phase: 'day' })
    const game = makeGame(state)

    // Starting night increments round to 3, but effect expires at 4
    const updatedGame = startNight(game)
    const newState = getCurrentState(updatedGame)
    const p = newState.players.find(p => p.id === 'p1')!
    expect(p.effects.filter(e => e.type === 'poisoned')).toHaveLength(1)
  })
})
