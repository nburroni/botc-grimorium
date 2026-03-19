import { describe, it, expect } from 'vitest'
import { resolveIntent } from '../pipeline'
import { makePlayer, makeState, makeGameWithHistory, addEffectTo } from './helpers'

describe('Multi-Intent Processing', () => {
  it('processes multiple kill intents independently', () => {
    const p1 = makePlayer({ id: 'p1', roleId: 'villager' })
    const p2 = makePlayer({ id: 'p2', roleId: 'villager' })
    const demon = makePlayer({ id: 'demon', roleId: 'imp' })
    const state = makeState({ players: [p1, p2, demon], round: 2 })
    const game = makeGameWithHistory([], state)

    const result1 = resolveIntent(
      { type: 'kill', sourceId: 'demon', targetId: 'p1', cause: 'demon' },
      state,
      game,
    )
    const result2 = resolveIntent(
      { type: 'kill', sourceId: 'demon', targetId: 'p2', cause: 'demon' },
      state,
      game,
    )

    expect(result1.type).toBe('resolved')
    expect(result2.type).toBe('resolved')
  })

  it('protection prevents one intent without affecting the other', () => {
    const p1Raw = makePlayer({ id: 'p1', roleId: 'soldier' })
    const p1 = addEffectTo(p1Raw, 'safe', { source: 'soldier' })
    const p2 = makePlayer({ id: 'p2', roleId: 'villager' })
    const demon = makePlayer({ id: 'demon', roleId: 'imp' })
    const state = makeState({ players: [p1, p2, demon], round: 2 })
    const game = makeGameWithHistory([], state)

    const result1 = resolveIntent(
      { type: 'kill', sourceId: 'demon', targetId: 'p1', cause: 'demon' },
      state,
      game,
    )
    const result2 = resolveIntent(
      { type: 'kill', sourceId: 'demon', targetId: 'p2', cause: 'demon' },
      state,
      game,
    )

    expect(result1.type).toBe('prevented')
    expect(result2.type).toBe('resolved')
  })
})
