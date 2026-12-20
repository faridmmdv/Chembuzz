import { rmSync } from 'node:fs';

for (const path of ['dist/chembuzz_icon.png', 'dist/icons']) {
  rmSync(path, { force: true, recursive: true });
}
