import { BadgeInterface, BadgeStatus } from './Badge.interface';
import style from './Badge.module.css';

export default function Badge(props: BadgeInterface) {
    const statusClass = props.status ?? BadgeStatus.Neutral;
  return (
    <span role="status" aria-label={props.ariaLabel} className={`body-s ${style.badge} ${style[statusClass]}`}>{props.label}</span>
  )
}
