"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { LoadStep } from "@/shared/ui/Loader";
import { DiveChart } from "./DiveChart";
import "./undertow.css";

const Mission = dynamic(() => import("./Mission"), { ssr:false });
export default function Dive() {
  const [step,setStep]=useState<LoadStep>("engine");
  const [ending,setEnding]=useState(false),[finished,setFinished]=useState(false);
  const finish=useCallback(()=>setEnding(true),[]);
  const ready=step==="done";
  const progress={swap:0,engine:.14,scene:.48,shaders:.94,done:1}[step];
  const label={swap:"Preparing dive",engine:"Starting renderer",scene:"Loading reef",shaders:"Loading shaders",done:"Dive ready"}[step];
  return <>
    {!finished && <Mission onStep={setStep} onFinish={finish}/>}
    <div className={`ut-ending${ending?" ut-ending-active":""}`} role="status" aria-hidden={!ending}
      onTransitionEnd={event=>{if(ending && event.target===event.currentTarget && event.propertyName==="opacity")setFinished(true);}}>
      {ending && <strong>Echo 02 saved</strong>}
    </div>
    <div className={`ut-boot ${ready?"ut-boot-done":""}`} aria-hidden={ready} role="status">
      {!ready && <DiveChart/>}
      <div className="ut-ping" aria-hidden="true"><i/><b/><em/></div>
      <strong>Mission: Undertow</strong>
      <div className="ut-progress" role="progressbar" aria-label="Dive preparation" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress*100)} aria-valuetext={label}>
        <i style={{transform:`scaleX(${progress})`,transitionDuration:step==="shaders"?"14s":ready?".25s":"1.4s"}}/>
      </div>
      <span className="ut-load-label">
        {!ready && <span className="ut-shader-dots" aria-hidden="true"><i/><i/><i/></span>}
        {label}
      </span>
    </div>
  </>;
}
