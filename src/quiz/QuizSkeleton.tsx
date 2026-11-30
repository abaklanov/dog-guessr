export const dogPhotoHeight = '18svh'
export const breedOptionCount = 4

const skeletonFill = 'bg-stone-300'

export function QuizSkeleton() {
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4" aria-hidden="true">
      <div
        className={`w-48 animate-pulse rounded-2xl ${skeletonFill}`}
        style={{ height: dogPhotoHeight }}
      />
      <div className="grid w-full grid-cols-2 gap-3">
        {Array.from({ length: breedOptionCount }, (_, index) => (
          <div key={index} className={`h-9 animate-pulse rounded-full ${skeletonFill}`} />
        ))}
      </div>
    </div>
  )
}
