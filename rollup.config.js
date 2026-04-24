import typescript from '@rollup/plugin-typescript';
import copy from 'rollup-plugin-copy';
import del from 'rollup-plugin-delete';

const dest = './build';

function stripExports() {
  return {
    name: 'strip-exports',
    renderChunk(code) {
      return { code: code.replace(/^exports\.\w+\s*=\s*\w+;$/gm, ''), map: null }
    }
  }
}

export default {
  input: 'src/BiliBiliScript.ts',
  output: {
    file: `${dest}/BiliBiliScript.js`,
    format: 'cjs',
    sourcemap: true,
  },
  plugins: [
    del({ targets: `${dest}/*` }),
    typescript({
      tsconfig: './tsconfig.json',
      exclude: ['src/**/*.test.ts'],
    }),
    stripExports(),
    copy({
      targets: [
        { src: 'src/BiliBiliConfig.json', dest },
        { src: 'src/BiliBiliIcon.png', dest },
      ],
    }),
  ],
};
