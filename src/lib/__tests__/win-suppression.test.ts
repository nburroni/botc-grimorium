import { describe, it, expect } from 'vitest'
import { checkWinCondition } from '../game'
import { makePlayer, makeState, makeGameWithHistory, addEffectTo } from './helpers'

describe('Win Condition Suppression', () => {
  it('good wins when all demons are dead (baseline)', () => {
    const demon = makePlayer({ id: 'demon', roleId: 'imp' })
    const deadDemon = addEffectTo(demon, 'dead')
    const townsfolk = makePlayer({ id: 'p1', roleId: 'villager' })
    const state = makeState({ players: [deadDemon, townsfolk], round: 2 })
    const game = makeGameWithHistory([], state)

    const winner = checkWinCondition(state, game)
    expect(winner).toBe('townsfolk')
  })
})
