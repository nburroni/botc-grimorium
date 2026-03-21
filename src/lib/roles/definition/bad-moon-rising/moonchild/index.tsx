import { useState } from 'react'
import { RoleDefinition } from '../../../types'
import {
  useI18n,
  interpolate,
  registerRoleTranslations,
  getRoleName,
  getRoleTranslations,
} from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'
import {
  NightActionLayout,
  NightStepListLayout,
} from '../../../../../components/layouts'
import type { NightStep } from '../../../../../components/layouts'
import { PlayerPickerList } from '../../../../../components/inputs'
import { Button, Icon } from '../../../../../components/atoms'
import { isAlive } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'
import type { Game } from '../../../../types'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('moonchild', 'en', en)
registerRoleTranslations('moonchild', 'es', es)

// Helper to check if a player was actually killed this night.
// Compares the player's state at night start vs now — if they gained
// the "dead" effect since the night began, they were killed this night.
// This correctly ignores prevented kills (e.g., Monk protection).
function wasKilledThisNight(game: Game, playerId: string): boolean {
  // Find the night_started entry
  let nightStartEntry = null
  for (let i = game.history.length - 1; i >= 0; i--) {
    if (game.history[i].type === 'night_started') {
      nightStartEntry = game.history[i]
      break
    }
  }
  if (!nightStartEntry) return false

  // Check if player was alive at night start
  const playerAtNightStart = nightStartEntry.stateAfter.players.find(
    (p) => p.id === playerId,
  )
  if (!playerAtNightStart) return false
  const wasAlive = !playerAtNightStart.effects.some((e) => e.type === 'dead')
  if (!wasAlive) return false

  // Check if player is dead now
  const currentState = game.history.at(-1)?.stateAfter
  if (!currentState) return false
  const playerNow = currentState.players.find((p) => p.id === playerId)
  if (!playerNow) return false

  return playerNow.effects.some((e) => e.type === 'dead')
}

const definition: RoleDefinition = {
  id: 'moonchild',
  team: 'outsider',
  icon: 'moonStar',
  nightOrder: 42,
  chaos: 30,

  shouldWake: (game, player) => {
    return wasKilledThisNight(game, player.id)
  },

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'userRound',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'player_choice',
    },
    {
      id: 'confirm_kill',
      icon: 'skull',
      getLabel: (t) => t.game.stepNarratorDecision,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<
      'step_list' | 'choose_player' | 'confirm_kill'
    >('step_list')
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
    const [playersDone, setPlayersDone] = useState(false)

    const roleT = getRoleTranslations('moonchild', language)
    const malfunctioning = isMalfunctioning(player)

    const alivePlayers = state.players.filter((p) => isAlive(p))

    const handleConfirmPlayer = () => {
      if (!selectedTarget) return
      setPlayersDone(true)
      setPhase('confirm_kill')
    }

    const handleKillConfirm = (shouldKill: boolean) => {
      if (!selectedTarget) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key:
                  shouldKill && !malfunctioning
                    ? 'roles.moonchild.history.revengeKill'
                    : 'roles.moonchild.history.revengeNoKill',
                params: {
                  player: player.id,
                  target: selectedTarget,
                },
              },
            ],
            data: {
              roleId: 'moonchild',
              playerId: player.id,
              action: 'revenge',
              targetId: selectedTarget,
              killed: shouldKill && !malfunctioning,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // Only kill when narrator confirms AND not malfunctioning
        ...(shouldKill &&
          !malfunctioning && {
            intent: {
              type: 'kill' as const,
              sourceId: player.id,
              targetId: selectedTarget,
              cause: 'moonchild',
            },
          }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_player',
          icon: 'userRound',
          label: t.game.stepChoosePlayer,
          status: playersDone ? ('done' as const) : ('pending' as const),
          audience: 'player_choice' as const,
        },
        {
          id: 'confirm_kill',
          icon: 'skull',
          label: t.game.stepNarratorDecision,
          status: 'pending' as const,
          audience: 'narrator' as const,
        },
      ]

      const handleSelectStep = (stepId: string) => {
        if (stepId === 'choose_player') setPhase('choose_player')
        else if (stepId === 'confirm_kill' && playersDone)
          setPhase('confirm_kill')
      }

      return (
        <NightStepListLayout
          icon='moonStar'
          roleName={getRoleName('moonchild', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={handleSelectStep}
        />
      )
    }

    // Step 1: Choose player
    if (phase === 'choose_player') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.info}
          description={interpolate(roleT.selectPlayer, {
            player: player.name,
          })}
          audience='player_choice'
        >
          <div className='mb-6'>
            <PlayerPickerList
              players={alivePlayers}
              selected={selectedTarget ? [selectedTarget] : []}
              onSelect={setSelectedTarget}
              selectionCount={1}
              variant='blue'
            />
          </div>

          <Button
            onClick={handleConfirmPlayer}
            disabled={!selectedTarget}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='check' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </NightActionLayout>
      )
    }

    // Step 2: Narrator confirms kill
    const targetPlayer = state.players.find((p) => p.id === selectedTarget)

    return (
      <NightActionLayout
        player={player}
        title={roleT.confirmTitle}
        description={interpolate(roleT.confirmKill, {
          target: targetPlayer?.name ?? '',
        })}
        audience='narrator'
      >
        <div className='flex flex-col gap-4'>
          <Button
            onClick={() => handleKillConfirm(true)}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='skull' size='md' className='mr-2' />
            {roleT.killYes}
          </Button>

          <Button
            onClick={() => handleKillConfirm(false)}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='x' size='md' className='mr-2' />
            {roleT.killNo}
          </Button>
        </div>
      </NightActionLayout>
    )
  },
}

export default definition
