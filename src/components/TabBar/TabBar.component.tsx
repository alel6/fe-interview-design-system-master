import React, { ReactElement, useRef } from 'react';
import { ReactNode, useState } from 'react';
import style from './TabBar.module.css';
import { TabBarInterface } from './TabBar.interface';
import TabBarContext from './TabBar.context';
import { TabInterface } from '../Tab/Tab.interface';
export default function TabBar(props: TabBarInterface & {children: ReactNode}) {
  const getInitialSelectedTab = () => {
    const childrenArray = React.Children.toArray(props.children) as ReactElement[];
    const tabsIds = childrenArray.map((child) => {
      return (child?.props as TabInterface)?.id
    })

    if(props.selectedTabId && tabsIds.includes(props.selectedTabId)) {
      return props.selectedTabId;
    }

    const firstTab = tabsIds?.length && tabsIds[0];
    return firstTab ? firstTab : '';
  }

  const [selectedTabID, setSelectedTabID] = useState(getInitialSelectedTab);
  const tabBarRef = useRef<HTMLDivElement>(null)

  const handleSelection = (e: React.MouseEvent | React.KeyboardEvent) => {
    setSelectedTabID(() => (e.target as HTMLElement).id);
  }

  const handleClick: React.MouseEventHandler<HTMLDivElement> = (e) => {
    handleSelection(e);
  }

  const handleKeyPress: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if(e.key === " " || e.key == "Enter") {
       handleSelection(e);
    }

    if(e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if(!tabBarRef?.current?.children) {
        return
      }
      const tabsArray= Array.from(tabBarRef.current.children) as HTMLElement[] ;
      const focusedIndex = tabsArray.findIndex(item => item === document.activeElement);
      const prevFocusedIndex = focusedIndex - 1 >= 0 ? focusedIndex - 1 : tabsArray.length - 1;
      const nextFocusedIndex = focusedIndex + 1 < tabsArray.length ? focusedIndex + 1 : 0;
      const newFocusIndex = e.key === "ArrowLeft" ? prevFocusedIndex : nextFocusedIndex;
      tabsArray[newFocusIndex].focus();
    }
  }

  return (
    <TabBarContext value={selectedTabID}>
      <div ref={tabBarRef} role="tablist" className={`${style.tabBar}`} onClick={(e)=>handleClick(e)} onKeyDown={(e)=>handleKeyPress(e)}>
          {props.children}
      </div>
    </TabBarContext>
  )
}
