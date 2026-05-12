import { ConfigManager } from '@ameon/shared';
import { GitCloner } from '@ameon/github';

async function main() {
  console.log('=== Testing Ameon Clone Functionality ===\n');

  const configManager = new ConfigManager('.ameon.test.yaml');
  const config = configManager.load();

  console.log(`Target directory: ${config.targetDir}`);
  console.log(`Repositories to clone: ${config.repos.length}\n`);

  const cloner = new GitCloner();

  for (const repo of config.repos) {
    console.log(`\n--- Processing: ${repo.url} ---`);
    const result = await cloner.clone({
      url: repo.url,
      targetDir: config.targetDir,
      branch: repo.branch,
      name: repo.name
    });

    console.log(`Result: ${result.success ? 'SUCCESS' : 'FAILED'}`);
    console.log(`Path: ${result.repoPath}`);
    if (result.error) {
      console.log(`Error: ${result.error}`);
    }
  }

  console.log('\n=== Test Complete ===');
}

main().catch(console.error);
