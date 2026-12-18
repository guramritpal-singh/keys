import Band from './Band.jsx'
import { business } from '../../data/business.js'

export default function About() {
  return (
    <Band id="about" title="About Us">
      <p>
        {business.name} is a local locksmith serving homes, businesses and drivers. We explain the job and
        the price before we start.
      </p>
    </Band>
  )
}
