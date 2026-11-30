import { useEffect, useRef, useState } from 'react'
import { PreloadedPhoto } from './quiz/PreloadedPhoto'
import { QuizQuestion } from './quiz/QuizQuestion'
import { QuizSkeleton, breedOptionCount } from './quiz/QuizSkeleton'

const startButtonColor = '#2b241c'
const breedListUrl = 'https://dog.ceo/api/breeds/list/all'

type BreedListResponse = {
  message: Record<string, string[]>
  status: string
}

type BreedImageResponse = {
  message: string
  status: string
}

type Question = {
  imageUrl: string
  options: string[]
  correct: string
}

type QuizPhase = 'ready' | 'waiting' | 'loading' | 'asking' | 'result' | 'error'

type QuizAreaProps = {
  asking: boolean
  running: boolean
  onStart: () => void
  onAnswer: (correct: boolean) => void
}

let cachedBreeds: string[] | null = null

function shuffle(breeds: string[]) {
  const copy = [...breeds]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swapIndex]
    copy[swapIndex] = current
  }
  return copy
}

async function loadBreeds() {
  if (cachedBreeds) return cachedBreeds
  const response = await fetch(breedListUrl)
  if (!response.ok) throw new Error('Breed list failed')
  const body = (await response.json()) as BreedListResponse
  if (body.status !== 'success') throw new Error('Breed list failed')
  cachedBreeds = Object.keys(body.message)
  return cachedBreeds
}

async function fetchQuestion(): Promise<Question> {
  const breeds = await loadBreeds()
  const correct = breeds[Math.floor(Math.random() * breeds.length)]
  const options = new Set<string>([correct])
  while (options.size < breedOptionCount) {
    options.add(breeds[Math.floor(Math.random() * breeds.length)])
  }
  const response = await fetch(`https://dog.ceo/api/breed/${correct}/images/random`)
  if (!response.ok) throw new Error('Breed image failed')
  const body = (await response.json()) as BreedImageResponse
  if (body.status !== 'success') throw new Error('Breed image failed')
  return { imageUrl: body.message, options: shuffle([...options]), correct }
}

export function QuizArea({ asking, running, onStart, onAnswer }: QuizAreaProps) {
  const [phase, setPhase] = useState<QuizPhase>('ready')
  const [question, setQuestion] = useState<Question | null>(null)
  const [incoming, setIncoming] = useState<Question | null>(null)
  const [photoReady, setPhotoReady] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const pendingQuestion = useRef<Promise<Question> | null>(null)
  const readyUrl = useRef<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!asking) return
    let cancelled = false
    setPhase('loading')
    setPicked(null)
    const pending = pendingQuestion.current ?? fetchQuestion()
    const startedHere = pendingQuestion.current === null
    pendingQuestion.current = pending
    if (startedHere) {
      readyUrl.current = null
      setPhotoReady(false)
      setIncoming(null)
    }
    pending
      .then((next) => {
        if (cancelled || pendingQuestion.current !== pending) return
        setIncoming(next)
      })
      .catch(() => {
        if (cancelled) return
        pendingQuestion.current = null
        setPhase('error')
      })
    return () => {
      cancelled = true
    }
  }, [asking, attempt])

  useEffect(() => {
    if (!asking || !incoming || readyUrl.current !== incoming.imageUrl) return
    pendingQuestion.current = null
    setQuestion(incoming)
    setPhase('asking')
  }, [asking, incoming, photoReady])

  function holdQuestion(promise: Promise<Question>) {
    pendingQuestion.current = promise
    readyUrl.current = null
    setPhotoReady(false)
    setIncoming(null)
    promise
      .then((next) => {
        if (pendingQuestion.current !== promise) return
        setIncoming(next)
      })
      .catch(() => undefined)
  }
  function markPhotoReady(src: string) {
    readyUrl.current = src
    setPhotoReady(true)
  }

  function handleStart() {
    holdQuestion(fetchQuestion())
    setPhase('waiting')
    onStart()
  }

  function handlePick(option: string) {
    if (!question || phase !== 'asking') return
    setPicked(option)
    setPhase('result')
    holdQuestion(fetchQuestion())
    onAnswer(option === question.correct)
  }

  const showSkeleton =
    phase !== 'ready' &&
    phase !== 'error' &&
    phase !== 'asking' &&
    (running || asking || phase === 'waiting' || phase === 'loading')

  return (
    <section
      aria-label="Quiz"
      aria-busy={showSkeleton}
      className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-auto px-6 py-4"
    >
      {phase === 'ready' ? (
        <button
          type="button"
          className="rounded-full px-8 py-3 text-lg font-medium text-white"
          style={{ backgroundColor: startButtonColor }}
          onClick={handleStart}
        >
          Start
        </button>
      ) : null}
      {incoming && phase !== 'asking' && phase !== 'error' ? (
        <PreloadedPhoto
          src={incoming.imageUrl}
          onReady={markPhotoReady}
          onError={() => setPhase('error')}
        />
      ) : null}
      {showSkeleton ? <QuizSkeleton /> : null}
      {phase === 'error' ? (
        <button
          type="button"
          className="rounded-full px-8 py-3 text-lg font-medium text-white"
          style={{ backgroundColor: startButtonColor }}
          onClick={() => setAttempt((current) => current + 1)}
        >
          Try again
        </button>
      ) : null}
      {!showSkeleton && question && (phase === 'asking' || phase === 'result') ? (
        <QuizQuestion
          imageUrl={question.imageUrl}
          options={question.options}
          correct={question.correct}
          picked={picked}
          revealed={phase === 'result'}
          onPick={handlePick}
        />
      ) : null}
    </section>
  )
}
