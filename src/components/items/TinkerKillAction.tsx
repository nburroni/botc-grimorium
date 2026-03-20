import { DayActionProps } from '../../lib/pipeline/types'
import { useI18n, interpolate, getEffectTranslations } from '../../lib/i18n'
import { Button, Icon, BackButton } from '../atoms'

/**
 * Day action component for the Tinker's vulnerability.
 * The narrator can choose to kill the Tinker during the day.
 */
export function TinkerKillAction({
  state,
  playerId,
  onComplete,
  onBack,
}: DayActionProps) {
  const { t, language } = useI18n()

  const tinker = state.players.find((p) => p.id === playerId)

  const handleConfirm = () => {
    if (!tinker) return

    onComplete({
      entries: [
        {
          type: 'night_action',
          message: [
            {
              type: 'i18n',
              key: 'effects.tinker_vulnerability.history.killed',
              params: {
                player: playerId,
              },
            },
          ],
          data: {
            action: 'tinker_killed',
            playerId,
            reason: 'tinker_vulnerability',
          },
        },
      ],
      addEffects: {
        [playerId]: [{ type: 'dead', expiresAt: 'never' }],
      },
    })
  }

  return (
    <div className='min-h-app bg-gradient-to-b from-amber-950 via-orange-950 to-grimoire-dark flex flex-col items-center justify-center p-6'>
      <div className='max-w-sm w-full'>
        <div className='flex items-center mb-4'>
          <BackButton onClick={onBack} />
          <span className='text-parchment-500 text-xs ml-1'>
            {t.common.back}
          </span>
        </div>

        {/* Header */}
        <div className='text-center mb-6'>
          <div className='w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-400/30 flex items-center justify-center mb-4'>
            <Icon name='wrench' size='2xl' className='text-red-400' />
          </div>
          <h2 className='font-tarot text-xl text-parchment-100 tracking-wider uppercase mb-2'>
            {t.game.tinkerKillAction ?? 'Kill the Tinker'}
          </h2>
          <p className='text-parchment-400 text-sm'>
            {interpolate(t.game.tinkerKillDescription ?? 'Kill {player}?', {
              player: tinker?.name ?? '?',
            })}
          </p>
        </div>

        {/* Action Buttons */}
        <div className='space-y-3'>
          <Button
            onClick={handleConfirm}
            fullWidth
            size='lg'
            variant='slayer'
          >
            <Icon name='skull' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </div>
      </div>
    </div>
  )
}
