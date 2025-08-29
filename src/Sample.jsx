import React, { useEffect, useState } from "react";
import { ClayButtonWithIcon } from "@clayui/button";
import { ClayIconSpriteContext } from "@clayui/icon";
import "@clayui/css/lib/css/atlas.css";

const Sample = ({}) => {

  return (
    <>

      <ClayIconSpriteContext.Provider value={window?.Liferay?.Icons?.spritemap}>

        <ClayButtonWithIcon
          aria-label="Edit"
          symbol="pencil"
          title="Edit"
        />

      </ClayIconSpriteContext.Provider>

    </>
  );
};

export default Sample;
