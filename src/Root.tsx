import React from "react";
import { Composition } from "remotion";
import { PresenterIntro } from "./scenes/PresenterIntro";
import { UnderseaCablePilot } from "./scenes/UnderseaCablePilot";
import { UnderseaCableDocumentary } from "./scenes/UnderseaCableDocumentary";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UnderseaCableDocumentary"
        component={UnderseaCableDocumentary}
        defaultProps={{ audioFile: "" }}
        durationInFrames={4470}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnderseaCablePilot"
        component={UnderseaCablePilot}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PresenterIntro"
        component={PresenterIntro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
