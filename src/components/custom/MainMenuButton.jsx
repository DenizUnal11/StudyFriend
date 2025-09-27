import React from "react";
import { Button } from "../ui/button";

const MainMenubutton = ({title,onpress}) =>{

    return(
        <Button className="h-1/4">
            {title}
        </Button>
    );

}

export default MainMenubutton;