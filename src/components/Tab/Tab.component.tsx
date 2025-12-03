import { ReactNode, useContext } from 'react';
import { TabInterface, TabVariant } from './Tab.interface';
import style from './Tab.module.css';
import TabBarContext from '../TabBar/TabBar.context';

export default function Tab(props: TabInterface & {children?: ReactNode}) {
  const variantClass = props.variant === TabVariant.Underline ? style[TabVariant.Underline] : '';
  const selectedTabId = useContext(TabBarContext);
  const isSelected = selectedTabId === props.id
  const selectedClass = isSelected ? style['selected'] : '';
  return (
    <button tabIndex={isSelected ? 0 : -1} 
      role="tab" 
      id={props.id} 
      aria-label={props.ariaLabel} 
      aria-controls={props.controls} 
      aria-selected={isSelected}
      className={`body-m ${style.tab} ${selectedClass} ${variantClass}`}>
        {props.label}{props.children}
    </button>
  )
}
