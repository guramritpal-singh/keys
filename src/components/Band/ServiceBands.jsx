import Band from './Band.jsx'
import { services } from '../../data/business.js'

export default function ServiceBands() {
  return services.map(({ id, title, intro, items }) => (
    <Band key={id} id={id} title={title} intro={intro}>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Band>
  ))
}
