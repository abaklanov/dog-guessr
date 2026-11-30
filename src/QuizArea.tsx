import { useState } from 'react'

const startButtonColor = '#2b241c'

type QuizAreaProps = {
  onStart: () => void
}

function QuizArea({ onStart }: QuizAreaProps) {
  const [hasStarted, setHasStarted] = useState(false)

  return (
    <section
      aria-label="Quiz"
      className="relative z-10 flex min-h-0 flex-1 items-center justify-center"
    >
      {hasStarted ? null : (
        <button
          type="button"
          className="rounded-full px-8 py-3 text-lg font-medium text-white"
          style={{ backgroundColor: startButtonColor }}
          onClick={() => {
            setHasStarted(true)
            onStart()
          }}
        >
          Start
        </button>
      )}
    </section>
  )
}

export default QuizArea
