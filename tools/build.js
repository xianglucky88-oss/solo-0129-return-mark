import { closeLeague, refereeSample } from '../domain/league-desk.js';
import { readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { run } from '../domain/run.js';
import { example } from '../domain/example.js';

for (const dir of ['domain', 'server', 'web', 'tools']) {
  const entries = await readdir(new URL(`../${dir}/`, import.meta.url));
  for (const name of entries.filter(item => item.endsWith('.js'))) {
    execFileSync(process.execPath, ['--check', `${dir}/${name}`], { stdio: 'inherit' });
  }
}
run(example());
closeLeague(refereeSample());
console.log('语法、原样例与联赛复核样例装载通过');
