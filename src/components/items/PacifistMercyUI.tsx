import { PipelineInputProps, ExecuteIntent } from '../../lib/pipeline/types'
import { useI18n, interpolate, getEffectTranslations } from '../../lib/i18n'
import { Button, Icon } from '../atoms'

/**
 * Pipeline UI component shown when the Pacifist effect may save a good player
 * from execution. The narrator decides whether to save or allow the execution.
 */
export function PacifistMercyUI({
  state,
  intent,
  onComplete,
}: PipelineInputProps) {
  const { t, language } = useI18n()
  const execute = intent as ExecuteIntent
  const effectT = getEffectTranslations('pacifist_mercy', language)

  const targetPlayer = state.players.find((p) => p.id === execute.playerId)

  return (
    <div className='min-h-app bg-gradient-to-b from-indigo-950 via-grimoire-purple to-grimoire-darker flex flex-col items-center justify-center p-6'>
      <div className='max-w-sm w-full'>
        {/* Header */}
        <div className='text-center mb-6'>
          <div className='w-16 h-16 mx-auto rounded-full bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center mb-4'>
            <Icon name='bird' size='2xl' className='text-indigo-400' />
          </div>
          <h2 className='font-tarot text-xl text-parchment-100 tracking-wider uppercase mb-2'>
            {effectT.name}
          </h2>
          <p className='text-parchment-400 text-sm'>
            {interpolate(t.game.pacifistSavePrompt ?? 'The Pacifist is in play. Save {player} from execution?', {
              player: targetPlayer?.name ?? '?',
            })}
          </p>
        </div>

        {/* Action Buttons */}
        <div className='space-y-3'>
          <Button
            onClick={() => onComplete(true)}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='shield' size='md' className='mr-2' />
            {t.game.pacifistSave ?? 'Save'}
          </Button>

          <Button
            onClick={() => onComplete(false)}
            fullWidth
            size='lg'
            variant='ghost'
          >
            <Icon name='skull' size='md' className='mr-2' />
            {t.game.pacifistAllowExecution ?? 'Allow Execution'}
          </Button>
        </div>
      </div>
    </div>
  )
}
