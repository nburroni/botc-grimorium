import { useState, useMemo } from 'react'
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
import { PlayerPickerList, RolePickerGrid } from '../../../../../components/inputs'
import { Button, Icon } from '../../../../../components/atoms'
import { isAlive } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'
import { getRole, getAllRoles } from '../../../../roles'
import { getScript } from '../../../../scripts'
import type { ScriptId } from '../../../../scripts'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('gambler', 'en', en)
registerRoleTranslations('gambler', 'es', es)

const definition: RoleDefinition = {
  id: 'gambler',
  team: 'townsfolk',
  icon: 'dices',
  nightOrder: 22, // After demon kills
  chaos: 20,

  shouldWake: (game, player) =>
    isAlive(player) && (game.history.at(-1)?.stateAfter.round ?? 0) >= 1,

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'userRound',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'player_choice',
    },
    {
      id: 'guess_role',
      icon: 'dices',
      getLabel: (t) => t.game.stepGuessRole,
      audience: 'player_choice',
    },
    {
      id: 'narrator_decision',
      icon: 'eye',
      getLabel: (t) => t.game.stepNarratorDecision,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, game, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<
      'step_list' | 'choose_player' | 'guess_role' | 'narrator_decision'
    >('step_list')
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
    const [selectedRole, setSelectedRole] = useState<string | null>(null)
    const [playerDone, setPlayerDone] = useState(false)
    const [roleDone, setRoleDone] = useState(false)

    const roleT = getRoleTranslations('gambler', language)
    const malfunctioning = isMalfunctioning(player)

    // All alive players
    const alivePlayers = state.players.filter((p) => isAlive(p))

    // Get roles from the current script for the role picker
    const scriptRoles = useMemo(() => {
      const scriptId = game.scriptId as ScriptId
      const script = getScript(scriptId)
      if (!script) return getAllRoles()
      return script.roles
        .map((roleId) => getRole(roleId))
        .filter((r): r is NonNullable<typeof r> => r !== undefined)
    }, [game.scriptId])

    const targetPlayer = state.players.find((p) => p.id === selectedTarget)
    const guessedRole = selectedRole ? getRole(selectedRole) : null

    const handleConfirmPlayer = () => {
      if (!selectedTarget) return
      setPlayerDone(true)
      setPhase('guess_role')
    }

    const handleConfirmRole = () => {
      if (!selectedRole) return
      setRoleDone(true)
      setPhase('narrator_decision')
    }

    const handleDecision = (isCorrect: boolean) => {
      if (!selectedTarget || !selectedRole) return

      const historyKey = isCorrect
        ? 'roles.gambler.history.guessedCorrectly'
        : 'roles.gambler.history.guessedWrong'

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
                  role: selectedRole,
                },
              },
            ],
            data: {
              roleId: 'gambler',
              playerId: player.id,
              action: isCorrect ? 'guess_correct' : 'guess_wrong',
              targetId: selectedTarget,
              guessedRoleId: selectedRole,
              isCorrect,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // If wrong and not malfunctioning, the Gambler dies through the pipeline
        ...(!isCorrect &&
          !malfunctioning && {
            intent: {
              type: 'kill' as const,
              sourceId: player.id,
              targetId: player.id,
              cause: 'gambler',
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
          status: playerDone ? 'done' : 'pending',
          audience: 'player_choice' as const,
        },
        {
          id: 'guess_role',
          icon: 'dices',
          label: t.game.stepGuessRole,
          status: roleDone ? 'done' : 'pending',
          audience: 'player_choice' as const,
        },
        {
          id: 'narrator_decision',
          icon: 'eye',
          label: t.game.stepNarratorDecision,
          status: 'pending',
          audience: 'narrator' as const,
        },
      ]

      const handleSelectStep = (stepId: string) => {
        if (stepId === 'choose_player') setPhase('choose_player')
        else if (stepId === 'guess_role' && playerDone) setPhase('guess_role')
        else if (stepId === 'narrator_decision' && roleDone)
          setPhase('narrator_decision')
      }

      return (
        <NightStepListLayout
          icon='dices'
          roleName={getRoleName('gambler', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={handleSelectStep}
        />
      )
    }

    // Step 1: Choose a player
    if (phase === 'choose_player') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.info}
          description={interpolate(roleT.selectPlayerToGuess, {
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
            onClick={handleConfirmPlayer}
            disabled={!selectedTarget}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='userRound' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </NightActionLayout>
      )
    }

    // Step 2: Guess a role
    if (phase === 'guess_role') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.guessRole}
          description={interpolate(roleT.selectRoleGuess, {
            player: player.name,
            target: targetPlayer?.name ?? '',
          })}
          audience="player_choice"
        >
          <div className='mb-6'>
            <RolePickerGrid
              roles={scriptRoles}
              state={state}
              selected={selectedRole ? [selectedRole] : []}
              onSelect={setSelectedRole}
              selectionCount={1}
            />
          </div>

          <Button
            onClick={handleConfirmRole}
            disabled={!selectedRole}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='dices' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </NightActionLayout>
      )
    }

    // Step 3: Narrator decides if guess is correct
    return (
      <NightActionLayout
        player={player}
        title={roleT.narratorDecision}
        description={interpolate(roleT.narratorDecisionDescription, {
          player: player.name,
          target: targetPlayer?.name ?? '',
          role: guessedRole ? getRoleName(guessedRole.id, language) : '',
        })}
        audience="narrator"
      >
        <div className='space-y-3'>
          <Button
            onClick={() => handleDecision(true)}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='check' size='md' className='mr-2' />
            {roleT.correct}
          </Button>

          <Button
            onClick={() => handleDecision(false)}
            fullWidth
            size='lg'
            variant='evil'
          >
            <Icon name='x' size='md' className='mr-2' />
            {roleT.wrong}
          </Button>
        </div>
      </NightActionLayout>
    )
  },
}

export default definition
