import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    files: ['src/components/three/**/*.{ts,tsx}'],
    rules: {
      // Three.js / R3F imperatively mutates camera and renderer (gl) instances inside useFrame/useEffect.
      'react-hooks/immutability': 'off',
    },
  },
  {
    ignores: [
      'out/**',
      '.next/**',
      'node_modules/**',
      'archive-sources/**',
      'next-env.d.ts',
    ],
  },
];

export default eslintConfig;
