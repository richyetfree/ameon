import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { logger } from './logger.js';

export interface RepoConfig {
  url: string;
  branch?: string;
  name?: string;
}

export interface AmeonConfig {
  targetDir: string;
  repos: RepoConfig[];
}

export class ConfigManager {
  private configPath: string;

  constructor(configPath?: string) {
    this.configPath = configPath || path.join(process.cwd(), '.ameon.yaml');
  }

  load(): AmeonConfig {
    if (!fs.existsSync(this.configPath)) {
      throw new Error(`Config file not found: ${this.configPath}`);
    }

    try {
      const content = fs.readFileSync(this.configPath, 'utf-8');
      const config = yaml.load(content) as AmeonConfig;

      this.validate(config);
      return config;
    } catch (error) {
      logger.error(`Failed to load config: ${error instanceof Error ? error.message : String(error)}`);
      throw error;
    }
  }

  private validate(config: AmeonConfig): void {
    if (!config.targetDir) {
      throw new Error('targetDir is required in config');
    }

    if (!config.repos || !Array.isArray(config.repos)) {
      throw new Error('repos must be an array');
    }

    for (const repo of config.repos) {
      if (!repo.url) {
        throw new Error('Each repo must have a url');
      }
    }
  }

  static createExample(outputPath: string): void {
    const example: AmeonConfig = {
      targetDir: './repos',
      repos: [
        {
          url: 'https://github.com/anthropics/anthropic-sdk-typescript',
          branch: 'main',
          name: 'anthropic-sdk'
        },
        {
          url: 'https://github.com/vercel/next.js',
          branch: 'canary'
        }
      ]
    };

    const content = yaml.dump(example, { indent: 2 });
    fs.writeFileSync(outputPath, content, 'utf-8');
    logger.success(`Created example config at ${outputPath}`);
  }
}
