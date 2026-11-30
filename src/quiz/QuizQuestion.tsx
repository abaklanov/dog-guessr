import { dogPhotoHeight } from './QuizSkeleton'

const optionColor = '#2b241c'
const correctColor = '#2f6b3a'
const wrongColor = '#8a3a2a'

type QuizQuestionProps = {
  imageUrl: string
  options: string[]
  correct: string
  picked: string | null
  revealed: boolean
  onPick: (option: string) => void
}

function breedLabel(breed: string) {
  return breed.charAt(0).toUpperCase() + breed.slice(1)
}

function optionBackground(option: string, picked: string | null, correct: string, revealed: boolean) {
  if (!revealed || option !== picked) return optionColor
  return option === correct ? correctColor : wrongColor
}

export function QuizQuestion({
  imageUrl,
  options,
  correct,
  picked,
  revealed,
  onPick,
}: QuizQuestionProps) {
  return (
    <>
      <img
        src={imageUrl}
        alt="Dog to identify"
        className="max-w-full object-contain"
        style={{ height: dogPhotoHeight }}
      />
      <div className="grid w-full max-w-md grid-cols-2 gap-3" role="group" aria-label="Breed options">
        {options.map((option) => {
          const chosen = revealed && option === picked
          const right = option === correct
          return (
            <button
              key={option}
              type="button"
              aria-pressed={chosen}
              disabled={revealed}
              className="rounded-full px-4 py-2 text-sm font-medium text-white"
              style={{
                backgroundColor: optionBackground(option, picked, correct, revealed),
                transition: 'none',
              }}
              onClick={() => onPick(option)}
            >
              {breedLabel(option)}
              {chosen ? <span className="sr-only">{right ? ', correct' : ', wrong'}</span> : null}
            </button>
          )
        })}
      </div>
    </>
  )
}
