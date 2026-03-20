import { NightFollowUpProps } from '../../lib/pipeline/types'
import { useI18n, interpolate } from '../../lib/i18n'
import { Button, Icon } from '../atoms'

/**
 * Night follow-up component for the Tinker's vulnerability.
 * The narrator can choose to kill the Tinker during the night.
 */
export function TinkerNightFollowUp({
  state,
  playerId,
  onComplete,
}: NightFollowUpProps) {
  const { t } = useI18n()

  const tinker = state.players.find((p) => p.id === playerId)

  const handleKill = () => {
    if (!tinker) return

    onComplete({
      entries: [
        {
          type: 'night_action',
          message: [
            {
              type: 'i18n',
              key: 'effects.tinker_vulnerability.history.killedAtNight',
              params: {
                player: playerId,
              },
            },
          ],
          data: {
            action: 'tinker_killed',
            playerId,
            reason: 'tinker_vulnerability',
            phase: 'night',
          },
        },
      ],
      addEffects: {
        [playerId]: [{ type: 'dead', expiresAt: 'never' }],
      },
    })
  }

  const handleSkip = () => {
    onComplete({
      entries: [
        {
          type: 'night_action',
          message: [
            {
              type: 'i18n',
              key: 'effects.tinker_vulnerability.history.spared',
              params: {
                player: playerId,
              },
            },
          ],
          data: {
            action: 'tinker_spared',
            playerId,
            reason: 'tinker_vulnerability',
          },
        },
      ],
    })
  }

  return (
    <div className='min-h-app bg-gradient-to-b from-amber-950 via-orange-950 to-grimoire-dark flex flex-col items-center justify-center p-6'>
      <div className='max-w-sm w-full'>
        {/* Header */}
        <div className='text-center mb-6'>
          <div className='w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-400/30 flex items-center justify-center mb-4'>
            <Icon name='wrench' size='2xl' className='text-red-400' />
          </div>
          <h2 className='font-tarot text-xl text-parchment-100 tracking-wider uppercase mb-2'>
            {t.game.tinkerNightKill ?? 'Tinker: Kill?'}
          </h2>
          <p className='text-parchment-400 text-sm'>
            {interpolate(t.game.tinkerNightKillDescription ?? 'Kill {player} tonight?', {
              player: tinker?.name ?? '?',
            })}
          </p>
        </div>

        {/* Action Buttons */}
        <div className='space-y-3'>
          <Button
            onClick={handleKill}
            fullWidth
            size='lg'
            variant='slayer'
          >
            <Icon name='skull' size='md' className='mr-2' />
            {t.game.tinkerKillConfirm ?? 'Kill'}
          </Button>

          <Button
            onClick={handleSkip}
            fullWidth
            size='lg'
            variant='ghost'
          >
            <Icon name='shield' size='md' className='mr-2' />
            {t.game.tinkerSpare ?? 'Spare'}
          </Button>
        </div>
      </div>
    </div>
  )
}
