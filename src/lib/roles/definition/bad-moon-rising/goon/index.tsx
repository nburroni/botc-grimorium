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

registerRoleTranslations('goon', 'en', en)
registerRoleTranslations('goon', 'es', es)

const definition: RoleDefinition = {
  id: 'goon',
  team: 'outsider',
  icon: 'shield',
  nightOrder: 45,
  chaos: 40,

  shouldWake: (_game, player) => isAlive(player),

  nightSteps: [
    {
      id: 'choose_targeter',
      icon: 'userRound',
      getLabel: (t) => t.game.stepNarratorDecision,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<
      'step_list' | 'choose_targeter' | 'choose_alignment'
    >('step_list')
    const [selectedTargeter, setSelectedTargeter] = useState<string | null>(
      null,
    )

    const roleT = getRoleTranslations('goon', language)
    const malfunctioning = isMalfunctioning(player)

    // Other alive players who could have targeted the Goon
    const otherAlivePlayers = state.players.filter(
      (p) => isAlive(p) && p.id !== player.id,
    )

    const handleConfirmTargeter = () => {
      if (!selectedTargeter) return
      setPhase('choose_alignment')
    }

    const handleSkip = () => {
      // No one targeted the Goon tonight
      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.goon.history.noTarget',
                params: { player: player.id },
              },
            ],
            data: {
              roleId: 'goon',
              playerId: player.id,
              action: 'no_target',
            },
          },
        ],
      })
    }

    const handleAlignmentChoice = (alignment: 'good' | 'evil') => {
      if (!selectedTargeter) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.goon.history.targeted',
                params: {
                  player: player.id,
                  targeter: selectedTargeter,
                  alignment,
                },
              },
            ],
            data: {
              roleId: 'goon',
              playerId: player.id,
              action: 'targeted',
              targeterId: selectedTargeter,
              newAlignment: alignment,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // Drunk the targeter (unless malfunctioning)
        ...(!malfunctioning && {
          addEffects: {
            [selectedTargeter]: [
              {
                type: 'poisoned',
                data: { source: 'goon' },
                expiresAt: 'end_of_day' as const,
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
          id: 'choose_targeter',
          icon: 'userRound',
          label: t.game.stepNarratorDecision,
          status: 'pending' as const,
          audience: 'narrator' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='shield'
          roleName={getRoleName('goon', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={() => setPhase('choose_targeter')}
        />
      )
    }

    // Step 1: Who targeted the Goon?
    if (phase === 'choose_targeter') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.info}
          description={interpolate(roleT.selectTargeter, {
            player: player.name,
          })}
          audience='narrator'
        >
          <div className='mb-6'>
            <PlayerPickerList
              players={otherAlivePlayers}
              selected={selectedTargeter ? [selectedTargeter] : []}
              onSelect={setSelectedTargeter}
              selectionCount={1}
              variant='blue'
            />
          </div>

          <div className='flex flex-col gap-3'>
            <Button
              onClick={handleConfirmTargeter}
              disabled={!selectedTargeter}
              fullWidth
              size='lg'
              variant='night'
            >
              <Icon name='check' size='md' className='mr-2' />
              {t.common.confirm}
            </Button>

            <Button onClick={handleSkip} fullWidth size='lg' variant='night'>
              <Icon name='arrowRight' size='md' className='mr-2' />
              {roleT.noOneTargeted}
            </Button>
          </div>
        </NightActionLayout>
      )
    }

    // Step 2: What alignment does the Goon become?
    const targeterPlayer = state.players.find(
      (p) => p.id === selectedTargeter,
    )

    return (
      <NightActionLayout
        player={player}
        title={roleT.alignmentTitle}
        description={interpolate(roleT.chooseAlignment, {
          targeter: targeterPlayer?.name ?? '',
        })}
        audience='narrator'
      >
        <div className='flex flex-col gap-4'>
          <Button
            onClick={() => handleAlignmentChoice('good')}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='sun' size='md' className='mr-2' />
            {roleT.alignGood}
          </Button>

          <Button
            onClick={() => handleAlignmentChoice('evil')}
            fullWidth
            size='lg'
            variant='evil'
          >
            <Icon name='moon' size='md' className='mr-2' />
            {roleT.alignEvil}
          </Button>
        </div>
      </NightActionLayout>
    )
  },
}

export default definition
