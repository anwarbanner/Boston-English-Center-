import { Reader } from './components/reader/Reader'
import { lesson } from './data/lesson'

export default function App() {
  return <Reader lesson={lesson} />
}
