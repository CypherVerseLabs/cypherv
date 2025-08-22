import { StandardReality, LostWorld, Button, Image } from "cyengine";
import Link from "../ideas/Link";
import Title from "../ideas/Title";
import Test from "../ideas/Text";
import { useState } from "react";
import Analytics from "../ideas/Analytics";

export default function SelectWorld() {
  const IMAGES = [
    "mstile-150x150.png",
    "/Bitconi/world_preview.png",
    "Rocks02.png",
  ];

  const [ind, setInd] = useState(0);
  const next = () => setInd((ind + 1) % IMAGES.length);
  const IMAGE_URL = IMAGES[ind];

  return (
    <StandardReality
      environmentProps={{
        dev: process.env.NODE_ENV === "development",
        canvasProps: { frameloop: "always" },
      }}
      playerProps={{ flying: false }}
    >
      <Analytics />
      <LostWorld />

      <Title position-z={-1.5} position-y={1.2}>
        welcome to the media world
      </Title>

      <Link href="/" position-z={-1.5} position-y={0.8}>
        back to the hub
      </Link>

      <group position-z={-5}>
        <Button onClick={next} position={[0.5, 0.5, 0]}>
          next image
        </Button>
        <Test name={`Image ${ind + 1}`} position-x={1.2}>
          <Image src={IMAGE_URL} framed />
        </Test>
      </group>
    </StandardReality>
  );
}
