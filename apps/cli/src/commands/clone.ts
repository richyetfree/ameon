import { Command } from 'commander';
import { ConfigManager, logger } from '@ameon/shared';
import { GitCloner } from '@ameon/github';

export const cloneCommand = new Command('clone')
  .description('Clone repositories from config file')
  .option('-c, --config <path>', 'Path to config file', '.ameon.yaml')
  .action(async (options) => {
    try {
      const configManager = new ConfigManager(options.config);
      const config = configManager.load();

      logger.info(`Loading config from ${options.config}`);
      logger.info(`Target directory: ${config.targetDir}`);
      logger.info(`Found ${config.repos.length} repositories to clone`);

      const cloner = new GitCloner();
      const results = await cloner.cloneMultiple(
        config.repos.map(repo => ({
          url: repo.url,
          targetDir: config.targetDir,
          branch: repo.branch,
          name: repo.name
        }))
      );

      const successful = results.filter(r => r.success).length;
      const failed = results.filter(r => !r.success).length;

      console.log('');
      logger.success(`Clone completed: ${successful} successful, ${failed} failed`);

      if (failed > 0) {
        process.exit(1);
      }
    } catch (error) {
      logger.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  });
