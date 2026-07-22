import { useState } from 'react';
import LightSwitch from './LightSwitch';

function Room() {

  const [isBright, setIsBright] = useState(false);

  function changeLight() {
    setIsBright(!isBright);
  }

  return (
    <div>
      <h1>
        {isBright ? "The room is bright" : "The room is dark"}
      </h1>

      <LightSwitch 
        isBright={isBright}
        changeLight={changeLight}
      />
    </div>
  );
}

export default Room;