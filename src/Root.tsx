import React from "react";
import { Composition } from "remotion";
import { PresenterIntro } from "./scenes/PresenterIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PresenterIntro"
      component={PresenterIntro}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
