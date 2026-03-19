import { describe, it, expect } from 'vitest'
import { resolveIntent } from '../pipeline'
import { makePlayer, makeState, makeGameWithHistory, addEffectTo } from './helpers'

describe('Force Kill', () => {
  it('bypasses safe protection handler', () => {
    const target = makePlayer({ id: 'target', roleId: 'soldier' })
    const protectedTarget = addEffectTo(target, 'safe', { source: 'soldier' })
    const attacker = makePlayer({ id: 'attacker', roleId: 'imp' })
    const state = makeState({ players: [protectedTarget, attacker], round: 2 })
    const game = makeGameWithHistory([], state)

    const result = resolveIntent(
      { type: 'kill', sourceId: 'attacker', targetId: 'target', cause: 'assassin', force: true },
      state,
      game,
    )

    expect(result.type).toBe('resolved')
  })

  it('normal kill is still blocked by safe', () => {
    const target = makePlayer({ id: 'target', roleId: 'soldier' })
    const protectedTarget = addEffectTo(target, 'safe', { source: 'soldier' })
    const attacker = makePlayer({ id: 'attacker', roleId: 'imp' })
    const state = makeState({ players: [protectedTarget, attacker], round: 2 })
    const game = makeGameWithHistory([], state)

    const result = resolveIntent(
      { type: 'kill', sourceId: 'attacker', targetId: 'target', cause: 'demon' },
      state,
      game,
    )

    expect(result.type).toBe('prevented')
  })
})
