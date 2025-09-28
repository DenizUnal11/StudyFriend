import React from "react";
import { Button } from "../ui/button";
import PixelRectangle from "./PixelRectangle";

const MainMenubutton = ({title,onpress}) =>{

    //pixel art button widths
    const startWidth = 60;
    const widths = [];
    const pixelRate = 10;
    for(let i = 0;i < pixelRate ; i++){
        i < pixelRate/2 ? widths.push(startWidth+i) : widths.push(startWidth+(pixelRate)-i-1);
    }

    return(

        <Button className="flex flex-col items-center justify-center h-1/3 bg-transparent hover:bg-transparent gap-0">
            <PixelRectangle startWidth = {70} pixelRate={10}/>
            <div className="absolute text-secondary">
                {title}
            </div>
        </Button>
);

}

export default MainMenubutton;