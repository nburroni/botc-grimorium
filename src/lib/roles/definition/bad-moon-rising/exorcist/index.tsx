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

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('exorcist', 'en', en)
registerRoleTranslations('exorcist', 'es', es)

const definition: RoleDefinition = {
  id: 'exorcist',
  team: 'townsfolk',
  icon: 'church',
  nightOrder: 18, // Before Monk at 20
  chaos: 25,

  shouldWake: (game, player) =>
    isAlive(player) && (game.history.at(-1)?.stateAfter.round ?? 0) >= 1,

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'church',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'player_choice',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, game, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<'step_list' | 'choose_player'>(
      'step_list',
    )
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)

    const roleT = getRoleTranslations('exorcist', language)
    const malfunctioning = isMalfunctioning(player)

    // Find last night's target by looking through history for this player's action
    let lastTarget: string | null = null
    for (let i = game.history.length - 1; i >= 0; i--) {
      const entry = game.history[i]
      if (
        entry.type === 'night_action' &&
        entry.data.roleId === 'exorcist' &&
        entry.data.playerId === player.id
      ) {
        lastTarget = entry.data.targetId as string
        break
      }
    }

    // Can choose any alive player except last night's target
    const alivePlayers = state.players.filter(
      (p) => isAlive(p) && p.id !== lastTarget,
    )

    const handleConfirm = () => {
      if (!selectedTarget) return

      const target = state.players.find((p) => p.id === selectedTarget)
      if (!target) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.exorcist.history.exorcisedPlayer',
                params: {
                  player: player.id,
                  target: target.id,
                },
              },
            ],
            data: {
              roleId: 'exorcist',
              playerId: player.id,
              action: 'exorcise',
              targetId: target.id,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // When malfunctioning, the exorcised effect is NOT applied
        ...(!malfunctioning && {
          addEffects: {
            [target.id]: [
              {
                type: 'exorcised',
                data: { source: 'exorcist' },
                expiresAt: 'end_of_night',
              },
            ],
          },
        }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_player',
          icon: 'church',
          label: t.game.stepChoosePlayer,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='church'
          roleName={getRoleName('exorcist', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={() => setPhase('choose_player')}
        />
      )
    }

    return (
      <NightActionLayout
        player={player}
        title={roleT.info}
        description={interpolate(roleT.selectPlayerToExorcise, {
          player: player.name,
        })}
        audience="player_choice"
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
          onClick={handleConfirm}
          disabled={!selectedTarget}
          fullWidth
          size='lg'
          variant='night'
        >
          <Icon name='church' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
