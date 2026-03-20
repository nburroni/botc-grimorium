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
import { isAlive, hasEffect } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('courtier', 'en', en)
registerRoleTranslations('courtier', 'es', es)

const definition: RoleDefinition = {
  id: 'courtier',
  team: 'townsfolk',
  icon: 'wine',
  nightOrder: 16, // Before Exorcist (18)
  chaos: 35,

  shouldWake: (_game, player) =>
    isAlive(player) && !hasEffect(player, 'courtier_used'),

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'wine',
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

    const roleT = getRoleTranslations('courtier', language)
    const malfunctioning = isMalfunctioning(player)

    // Can choose any alive player
    const alivePlayers = state.players.filter((p) => isAlive(p))

    const handleConfirm = () => {
      if (!selectedTarget) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.courtier.history.poisonedPlayer',
                params: {
                  player: player.id,
                  target: selectedTarget,
                },
              },
            ],
            data: {
              roleId: 'courtier',
              playerId: player.id,
              action: 'poison',
              targetId: selectedTarget,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        addEffects: {
          // Always mark the Courtier as used (ability spent)
          [player.id]: [
            { type: 'courtier_used', expiresAt: 'never' },
          ],
          // Only apply poison when not malfunctioning
          ...(!malfunctioning && {
            [selectedTarget]: [
              {
                type: 'poisoned',
                data: { source: 'courtier' },
                expiresAtRound: state.round + 3,
              },
            ],
          }),
        },
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_player',
          icon: 'wine',
          label: t.game.stepChoosePlayer,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='wine'
          roleName={getRoleName('courtier', language)}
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
        description={interpolate(roleT.selectPlayer, {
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
          <Icon name='wine' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
