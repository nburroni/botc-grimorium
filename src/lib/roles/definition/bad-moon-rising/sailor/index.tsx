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

registerRoleTranslations('sailor', 'en', en)
registerRoleTranslations('sailor', 'es', es)

const definition: RoleDefinition = {
  id: 'sailor',
  team: 'townsfolk',
  icon: 'sailboat',
  nightOrder: 10, // Early — drunk takes effect before other roles wake
  chaos: 30,

  initialEffects: [{ type: 'sailor_protection', expiresAt: 'never' }],

  shouldWake: (_game, player) => isAlive(player),

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'sailboat',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'player_choice',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<'step_list' | 'choose_player'>(
      'step_list',
    )
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)

    const roleT = getRoleTranslations('sailor', language)
    const malfunctioning = isMalfunctioning(player)

    // Sailor can choose self or any other alive player
    const alivePlayers = state.players.filter((p) => isAlive(p))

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
                key: 'roles.sailor.history.madePlayerDrunk',
                params: {
                  player: player.id,
                  target: target.id,
                },
              },
            ],
            data: {
              roleId: 'sailor',
              playerId: player.id,
              action: 'drunk',
              targetId: target.id,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // When malfunctioning, the drunk effect is NOT applied
        ...(!malfunctioning && {
          addEffects: {
            [target.id]: [
              {
                type: 'drunk',
                data: { source: 'sailor' },
                expiresAt: 'end_of_day',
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
          icon: 'sailboat',
          label: t.game.stepChoosePlayer,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='sailboat'
          roleName={getRoleName('sailor', language)}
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
        description={interpolate(roleT.selectPlayerToDrunk, {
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
          <Icon name='sailboat' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
