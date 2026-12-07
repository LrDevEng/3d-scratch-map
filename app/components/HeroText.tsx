'use client';

import { Text3D, useTexture } from '@react-three/drei';
import { type Vector3 } from '@react-three/fiber';

type Props = {
  text: string;
  position: Vector3;
  fontSize?: number;
};

export default function HeroText({ text, position, fontSize = 0.7 }: Props) {
  // Self-hosted matcap (green tones #46804D -> #CBE9AC), so the hero text
  // does not depend on an external CDN while loading
  const matcapTexture = useTexture('/textures/matcap_green.png');

  return (
    <mesh position={position}>
      <Text3D
        font="/fonts/quicksand-semi-bold.json"
        size={fontSize}
        scale={[1, 1, 0.3]}
      >
        {text}
        <meshMatcapMaterial color="#66b14e" matcap={matcapTexture} />
      </Text3D>
    </mesh>
  );
}
