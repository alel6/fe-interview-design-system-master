import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Tab from "./components/Tab/Tab.component";
import TabBar from "./components/TabBar/TabBar.component";
import { TabVariant } from "./components/Tab/Tab.interface";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

const handlePanelActivation: React.MouseEventHandler<HTMLDivElement> = (e) => {
    const nextActiveId = (e.target as HTMLElement).getAttribute('aria-controls');
    if(!nextActiveId) return
    const panels = document.querySelectorAll('[role="tabpanel"]');
    panels.forEach(panel => {
        panel.setAttribute('aria-hidden', panel.id === nextActiveId ? 'false' : 'true');
    })
}

root.render(<React.StrictMode>
    <div onClick={(e)=>{handlePanelActivation(e)}}>
        <TabBar >
            <Tab label="Emails" id="tab1-email" controls="panel1" variant={TabVariant.Pill}></Tab>
            <Tab label="Files" id="tab2-files" controls="panel2" variant={TabVariant.Pill}></Tab>
            <Tab label="Edits" id="tab3-edits" controls="panel3" variant={TabVariant.Pill}></Tab>
            <Tab label="Dashboard" id="tab4-dashb" controls="panel4" variant={TabVariant.Pill}></Tab>
            <Tab label="Messages" id="tab5-msgs" controls="panel5" variant={TabVariant.Pill}></Tab>
        </TabBar>
        <div role="tabpanel" id="panel1" aria-hidden="false"><div><span></span><span></span><span></span><span></span></div></div>
        <div role="tabpanel" id="panel2" aria-hidden="true"><div><span></span><span></span><span></span><span></span></div></div>
        <div role="tabpanel" id="panel3" aria-hidden="true"><div><span></span><span></span><span></span><span></span></div></div>
        <div role="tabpanel" id="panel4" aria-hidden="true"><div><span></span><span></span><span></span><span></span></div></div>
        <div role="tabpanel" id="panel5" aria-hidden="true"><div><span></span><span></span><span></span><span></span></div></div>
    </div>
</React.StrictMode>);
