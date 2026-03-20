import { useState, useCallback } from 'react'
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

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('innkeeper', 'en', en)
registerRoleTranslations('innkeeper', 'es', es)

const definition: RoleDefinition = {
  id: 'innkeeper',
  team: 'townsfolk',
  icon: 'key',
  nightOrder: 19, // After exorcist (18), before monk (20)
  chaos: 25,

  shouldWake: (game, player) =>
    isAlive(player) && (game.history.at(-1)?.stateAfter.round ?? 0) >= 1,

  nightSteps: [
    {
      id: 'choose_players',
      icon: 'shield',
      getLabel: (t) => t.game.stepSelectPlayers,
      audience: 'player_choice',
    },
    {
      id: 'choose_drunk',
      icon: 'beer',
      getLabel: (t) => t.game.stepChooseDrunk,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<
      'step_list' | 'choose_players' | 'choose_drunk'
    >('step_list')
    const [selectedTargets, setSelectedTargets] = useState<string[]>([])
    const [selectedDrunk, setSelectedDrunk] = useState<string | null>(null)

    const roleT = getRoleTranslations('innkeeper', language)
    const malfunctioning = isMalfunctioning(player)

    // Innkeeper can choose any alive players (not themselves)
    const otherAlivePlayers = state.players.filter(
      (p) => isAlive(p) && p.id !== player.id,
    )

    // Toggle handler for multi-select (selectionCount=2)
    const handleToggleTarget = useCallback(
      (playerId: string) => {
        setSelectedTargets((prev) => {
          if (prev.includes(playerId)) {
            return prev.filter((id) => id !== playerId)
          }
          if (prev.length >= 2) return prev
          return [...prev, playerId]
        })
      },
      [],
    )

    const handleConfirmPlayers = () => {
      if (selectedTargets.length !== 2) return
      setPhase('choose_drunk')
    }

    // The 2 chosen players — for the narrator to pick which is drunk
    const chosenPlayers = state.players.filter((p) =>
      selectedTargets.includes(p.id),
    )

    const handleConfirmDrunk = () => {
      if (!selectedDrunk) return
      if (selectedTargets.length !== 2) return

      const target1 = selectedTargets[0]
      const target2 = selectedTargets[1]

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.innkeeper.history.protectedPlayers',
                params: {
                  player: player.id,
                  target1,
                  target2,
                  drunk: selectedDrunk,
                },
              },
            ],
            data: {
              roleId: 'innkeeper',
              playerId: player.id,
              action: 'protect_and_drunk',
              targetIds: selectedTargets,
              drunkTargetId: selectedDrunk,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // When malfunctioning, no effects applied at all
        ...(!malfunctioning && {
          addEffects: {
            [target1]: [
              {
                type: 'safe',
                data: { source: 'innkeeper' },
                expiresAt: 'end_of_night',
              },
              ...(target1 === selectedDrunk
                ? [
                    {
                      type: 'drunk' as const,
                      data: { source: 'innkeeper' },
                      expiresAt: 'end_of_day' as const,
                    },
                  ]
                : []),
            ],
            [target2]: [
              {
                type: 'safe',
                data: { source: 'innkeeper' },
                expiresAt: 'end_of_night',
              },
              ...(target2 === selectedDrunk
                ? [
                    {
                      type: 'drunk' as const,
                      data: { source: 'innkeeper' },
                      expiresAt: 'end_of_day' as const,
                    },
                  ]
                : []),
            ],
          },
        }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_players',
          icon: 'shield',
          label: t.game.stepSelectPlayers,
          status: 'pending',
          audience: 'player_choice' as const,
        },
        {
          id: 'choose_drunk',
          icon: 'beer',
          label: t.game.stepChooseDrunk,
          status: 'pending',
          audience: 'narrator' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='key'
          roleName={getRoleName('innkeeper', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={() => setPhase('choose_players')}
        />
      )
    }

    // Step 1: Choose 2 players (player-facing)
    if (phase === 'choose_players') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.info}
          description={interpolate(roleT.selectPlayersToProtect, {
            player: player.name,
          })}
          audience="player_choice"
        >
          <div className='mb-6'>
            <PlayerPickerList
              players={otherAlivePlayers}
              selected={selectedTargets}
              onSelect={handleToggleTarget}
              selectionCount={2}
              variant='blue'
            />
          </div>

          <Button
            onClick={handleConfirmPlayers}
            disabled={selectedTargets.length !== 2}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='shield' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </NightActionLayout>
      )
    }

    // Step 2: Narrator picks which of the 2 is drunk
    return (
      <NightActionLayout
        player={player}
        title={roleT.chooseDrunkPlayer}
        description={roleT.chooseDrunkPlayer}
        audience="narrator"
      >
        <div className='mb-6'>
          <PlayerPickerList
            players={chosenPlayers}
            selected={selectedDrunk ? [selectedDrunk] : []}
            onSelect={setSelectedDrunk}
            selectionCount={1}
            variant='blue'
          />
        </div>

        <Button
          onClick={handleConfirmDrunk}
          disabled={!selectedDrunk}
          fullWidth
          size='lg'
          variant='night'
        >
          <Icon name='beer' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
