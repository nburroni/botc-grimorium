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
import { isAlive, hasEffect, getDeadPlayers } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('professor', 'en', en)
registerRoleTranslations('professor', 'es', es)

const definition: RoleDefinition = {
  id: 'professor',
  team: 'townsfolk',
  icon: 'graduationCap',
  nightOrder: 38, // Late — after deaths resolved
  chaos: 35,

  shouldWake: (game, player) => {
    if (!isAlive(player)) return false
    if (hasEffect(player, 'professor_used')) return false
    // Only wake if there are dead players
    const currentState = game.history.at(-1)?.stateAfter
    if (!currentState) return false
    const round = currentState.round ?? 0
    if (round <= 1) return false // Not first night
    return getDeadPlayers(currentState).length > 0
  },

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'graduationCap',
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

    const roleT = getRoleTranslations('professor', language)
    const malfunctioning = isMalfunctioning(player)

    // Dead players only
    const deadPlayers = getDeadPlayers(state)

    const handleConfirm = () => {
      if (!selectedTarget) return

      const historyKey = malfunctioning
        ? 'roles.professor.history.resurrectionFailed'
        : 'roles.professor.history.resurrectedPlayer'

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: historyKey,
                params: {
                  player: player.id,
                  target: selectedTarget,
                },
              },
            ],
            data: {
              roleId: 'professor',
              playerId: player.id,
              action: 'resurrect',
              targetId: selectedTarget,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        addEffects: {
          // Always mark as used
          [player.id]: [
            { type: 'professor_used', expiresAt: 'never' },
          ],
        },
        // Remove dead effect when not malfunctioning
        ...(!malfunctioning && {
          removeEffects: {
            [selectedTarget]: ['dead'],
          },
        }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_player',
          icon: 'graduationCap',
          label: t.game.stepChoosePlayer,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='graduationCap'
          roleName={getRoleName('professor', language)}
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
            players={deadPlayers}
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
          <Icon name='graduationCap' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
