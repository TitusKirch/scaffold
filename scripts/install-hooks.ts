/**
 * The `prepare` script: installs the lefthook hooks.
 *
 * `prepare` runs on every install, including where there is no git repository
 * — a Docker build that copies only the manifests, an unpacked tarball.
 * `lefthook install` exits non-zero there, which would fail the whole install;
 * husky skipped such a tree silently, and so does this. Inside a repository a
 * failing `lefthook install` still fails the install.
 */
import { execFileSync } from 'node:child_process';

try {
  execFileSync('git', ['rev-parse', '--git-dir'], { stdio: 'ignore' });
} catch {
  process.exit(0);
}

// `shell` on Windows only: there the binary on PATH is `lefthook.cmd`.
execFileSync('lefthook', ['install'], {
  stdio: 'inherit',
  shell: process.platform === 'win32'
});
