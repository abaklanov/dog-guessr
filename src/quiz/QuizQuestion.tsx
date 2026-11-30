import { dogPhotoHeight } from './QuizSkeleton'

const optionColor = '#2b241c'
const optionSelectedColor = '#8a5a2a'
const correctColor = '#2f6b3a'
const wrongColor = '#8a3a2a'
const submitColor = '#2b241c'

type QuizQuestionProps = {
  imageUrl: string
  options: string[]
  selected: string | null
  revealed: boolean
  answeredCorrectly: boolean
  onSelect: (option: string) => void
  onSubmit: () => void
}

function breedLabel(breed: string) {
  return breed.charAt(0).toUpperCase() + breed.slice(1)
}

export function QuizQuestion({
  imageUrl,
  options,
  selected,
  revealed,
  answeredCorrectly,
  onSelect,
  onSubmit,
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
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={selected === option}
            disabled={revealed}
            className="rounded-full px-4 py-2 text-sm font-medium text-white disabled:opacity-80"
            style={{
              backgroundColor: selected === option ? optionSelectedColor : optionColor,
            }}
            onClick={() => onSelect(option)}
          >
            {breedLabel(option)}
          </button>
        ))}
      </div>
      {revealed ? (
        <p role="status" style={{ color: answeredCorrectly ? correctColor : wrongColor }}>
          {answeredCorrectly ? 'Correct' : 'Wrong'}
        </p>
      ) : (
        <button
          type="button"
          className="rounded-full px-8 py-3 text-lg font-medium text-white disabled:opacity-40"
          style={{ backgroundColor: submitColor }}
          disabled={selected === null}
          onClick={onSubmit}
        >
          Submit
        </button>
      )}
    </>
  )
}
