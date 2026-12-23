export interface Photo {
  src: string
  alt?: string
  credit?: string
  source?: string
}

export interface Line {
  speaker: string
  text: string
  time?: string
}

export interface Word {
  word: string
  meaning: string
  example?: string
  photo?: Photo
}

export interface Pair {
  id: string
  left: string
  right: string
}

export interface Group {
  id: string
  title: string
  items: string[]
}

export type Question =
  | { id: string; kind: 'choice'; prompt: string; options: string[]; answer: string }
  | { id: string; kind: 'gap'; before: string; after: string; answer: string }

interface SlideBase {
  id: string
  title: string
  subtitle?: string
  cue?: string
}

export type Slide = SlideBase &
  (
    | {
        type: 'cover'
        badge: string
        level: string
        unitNumber?: string
        unitTitle?: string
        photo?: Photo
      }
    | { type: 'list'; intro?: string; items: string[]; labels?: string[] }
    | { type: 'video'; youtubeId: string | null; dialogue: Line[] }
    | { type: 'vocabulary'; words: Word[] }
    | { type: 'quiz'; questions: Question[]; listening?: Line[] }
    | { type: 'expressions'; groups: Group[] }
    | { type: 'match'; pairs: Pair[]; rightOrder?: string[] }
    | { type: 'wordwall'; src: string }
    | {
        type: 'writing'
        task: string
        include: string[]
        starters: string[]
        minWords: number
        maxWords: number
      }
    | {
        type: 'wrapUp'
        question: string
        highlight?: string
        intro?: string
        closing: string
        suggestions?: string[]
        photo?: Photo
      }
  )

export type SlideOf<T extends Slide['type']> = Extract<Slide, { type: T }>

export interface Lesson {
  title: string
  unit: string
  level: string
  slides: Slide[]
}
