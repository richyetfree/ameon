import { Command } from 'commander';
import { ConfigManager } from '@ameon/shared';

export const initCommand = new Command('init')
  .description('Initialize Ameon configuration file')
  .option('-o, --output <path>', 'Output path for config file', '.ameon.yaml')
  .action((options) => {
    try {
      ConfigManager.createExample(options.output);
    } catch (error) {
      console.error('Failed to initialize config:', error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  });
