import type { Slide } from '../../types/lesson'
import { MatchActivity } from '../activities/MatchActivity'
import { QuizActivity } from '../activities/QuizActivity'
import { WritingActivity } from '../activities/WritingActivity'
import { CoverSlide } from '../slides/CoverSlide'
import { ExpressionsSlide } from '../slides/ExpressionsSlide'
import { ListSlide } from '../slides/ListSlide'
import { VideoSlide } from '../slides/VideoSlide'
import { VocabularySlide } from '../slides/VocabularySlide'
import { WordwallSlide } from '../slides/WordwallSlide'
import { WrapUpSlide } from '../slides/WrapUpSlide'

interface Props {
  slide: Slide
  onNext: () => void
}

function renderSlide({ slide, onNext }: Props) {
  switch (slide.type) {
    case 'cover':
      return <CoverSlide slide={slide} onStart={onNext} />
    case 'list':
      return <ListSlide slide={slide} />
    case 'video':
      return <VideoSlide slide={slide} />
    case 'vocabulary':
      return <VocabularySlide slide={slide} />
    case 'quiz':
      return <QuizActivity slide={slide} />
    case 'expressions':
      return <ExpressionsSlide slide={slide} />
    case 'match':
      return <MatchActivity slide={slide} />
    case 'wordwall':
      return <WordwallSlide slide={slide} />
    case 'writing':
      return <WritingActivity slide={slide} />
    case 'wrapUp':
      return <WrapUpSlide slide={slide} />
  }
}

export function SlideStage(props: Props) {
  const width = props.slide.type === 'video' ? 'max-w-none' : 'max-w-5xl'

  return (
    <div className="stage-glow min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
      <section
        aria-label={props.slide.title}
        className={`slide-enter mx-auto flex min-h-full flex-col justify-center px-4 py-8 sm:px-8 ${width}`}
      >
        {renderSlide(props)}
      </section>
    </div>
  )
}
