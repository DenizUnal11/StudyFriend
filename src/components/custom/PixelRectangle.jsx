import React from "react";

export default function PixelRectangle({startWidth = 60, pixelRate = 10}){
    const widths = [];
    for(let i = 0;i < pixelRate ; i++){
        i < pixelRate/2 ? widths.push(startWidth+i) : widths.push(startWidth+(pixelRate)-i-1);
    }

    return(
        <>
        {widths.map((w,i)=>(
            <div key={i} className="bg-slate-700 h-2" style={{width:`${w}%`}}></div>
        ))}
        </>
    );
}