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
import { MalfunctionConfigStep } from '../../../../../components/items/MalfunctionConfigStep'
import { isAlive } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('chambermaid', 'en', en)
registerRoleTranslations('chambermaid', 'es', es)

const definition: RoleDefinition = {
  id: 'chambermaid',
  team: 'townsfolk',
  icon: 'bed',
  nightOrder: 40, // Late — needs to know who woke
  chaos: 20,

  shouldWake: (_game, player) => isAlive(player),

  nightSteps: [
    {
      id: 'choose_players',
      icon: 'userRound',
      getLabel: (t) => t.game.stepSelectPlayers,
      audience: 'player_choice',
    },
    {
      id: 'input_count',
      icon: 'listOrdered',
      getLabel: (t) => t.game.stepNarratorDecision,
      audience: 'narrator',
    },
    {
      id: 'show_result',
      icon: 'eye',
      getLabel: (t) => t.game.stepShowResult,
      audience: 'player_reveal',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<
      'step_list' | 'choose_players' | 'configure_malfunction' | 'input_count' | 'show_result'
    >('step_list')
    const [selectedTargets, setSelectedTargets] = useState<string[]>([])
    const [count, setCount] = useState<number>(0)
    const [playersDone, setPlayersDone] = useState(false)
    const [countDone, setCountDone] = useState(false)

    const roleT = getRoleTranslations('chambermaid', language)
    const malfunctioning = isMalfunctioning(player)

    // All alive players except self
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
      setPlayersDone(true)
      if (malfunctioning) {
        setPhase('configure_malfunction')
      } else {
        setPhase('input_count')
      }
    }

    const handleMalfunctionComplete = (value: number) => {
      setCount(value)
      setCountDone(true)
      setPhase('show_result')
    }

    const handleCountConfirm = (value: number) => {
      setCount(value)
      setCountDone(true)
      setPhase('show_result')
    }

    const handleComplete = () => {
      if (selectedTargets.length !== 2) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.chambermaid.history.checkedPlayers',
                params: {
                  player: player.id,
                  target1: selectedTargets[0],
                  target2: selectedTargets[1],
                  count: String(count),
                },
              },
            ],
            data: {
              roleId: 'chambermaid',
              playerId: player.id,
              action: 'check_woke',
              targetIds: selectedTargets,
              count,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_players',
          icon: 'userRound',
          label: t.game.stepSelectPlayers,
          status: playersDone ? 'done' : 'pending',
          audience: 'player_choice' as const,
        },
        ...(malfunctioning
          ? [
              {
                id: 'configure_malfunction',
                icon: 'flask' as const,
                label: t.game.stepConfigureMalfunction,
                status: countDone ? ('done' as const) : ('pending' as const),
                audience: 'narrator' as const,
              },
            ]
          : [
              {
                id: 'input_count',
                icon: 'listOrdered' as const,
                label: t.game.stepNarratorDecision,
                status: countDone ? ('done' as const) : ('pending' as const),
                audience: 'narrator' as const,
              },
            ]),
        {
          id: 'show_result',
          icon: 'eye',
          label: t.game.stepShowResult,
          status: 'pending' as const,
          audience: 'player_reveal' as const,
        },
      ]

      const handleSelectStep = (stepId: string) => {
        if (stepId === 'choose_players') setPhase('choose_players')
        else if (stepId === 'input_count' && playersDone) setPhase('input_count')
        else if (stepId === 'configure_malfunction' && playersDone) setPhase('configure_malfunction')
        else if (stepId === 'show_result' && countDone) setPhase('show_result')
      }

      return (
        <NightStepListLayout
          icon='bed'
          roleName={getRoleName('chambermaid', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={handleSelectStep}
        />
      )
    }

    // Step 1: Choose 2 players
    if (phase === 'choose_players') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.info}
          description={interpolate(roleT.selectPlayers, {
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
            <Icon name='check' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </NightActionLayout>
      )
    }

    // Malfunction: narrator picks false count
    if (phase === 'configure_malfunction') {
      return (
        <MalfunctionConfigStep
          type='number'
          roleIcon='bed'
          roleName={getRoleName('chambermaid', language)}
          playerName={player.name}
          numberRange={{ min: 0, max: 2 }}
          onComplete={handleMalfunctionComplete}
        />
      )
    }

    // Step 2: Narrator inputs count
    if (phase === 'input_count') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.inputCount}
          description={roleT.inputCount}
          audience="narrator"
        >
          <div className='flex items-center justify-center gap-6 mb-6'>
            {[0, 1, 2].map((n) => (
              <button
                key={n}
                onClick={() => handleCountConfirm(n)}
                className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center text-2xl font-tarot transition-all active:scale-[0.92] ${
                  count === n && countDone
                    ? 'bg-indigo-600/40 border-indigo-400/60 text-indigo-200'
                    : 'bg-white/5 border-white/20 text-parchment-300 hover:bg-white/10'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </NightActionLayout>
      )
    }

    // Step 3: Show result to player
    return (
      <NightActionLayout
        player={player}
        title={interpolate(roleT.wokeCount, { count: String(count) })}
        description={interpolate(roleT.wokeCount, { count: String(count) })}
        audience="player_reveal"
      >
        <div className='text-center mb-8'>
          <div className='text-7xl font-tarot text-indigo-300 mb-4'>{count}</div>
          <p className='text-lg text-parchment-300'>
            {interpolate(roleT.wokeCount, { count: String(count) })}
          </p>
        </div>

        <Button
          onClick={handleComplete}
          fullWidth
          size='lg'
          variant='night'
        >
          <Icon name='check' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
