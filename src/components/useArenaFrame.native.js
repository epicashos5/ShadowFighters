import { useFrame } from '@react-three/fiber/native';

export function useArenaFrame(ref, update) {
  useFrame((state, delta) => {
    if (ref.current) update(ref.current, state, delta);
  });
}
