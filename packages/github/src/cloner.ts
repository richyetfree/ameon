import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { logger } from '@ameon/shared';

export interface CloneOptions {
  url: string;
  targetDir: string;
  branch?: string;
  name?: string;
}

export interface CloneResult {
  success: boolean;
  repoPath: string;
  error?: string;
}

export class GitCloner {
  async clone(options: CloneOptions): Promise<CloneResult> {
    const { url, targetDir, branch, name } = options;

    const repoName = name || this.extractRepoName(url);
    const repoPath = path.join(targetDir, repoName);

    if (fs.existsSync(repoPath)) {
      logger.warn(`Repository already exists at ${repoPath}, skipping`);
      return { success: true, repoPath };
    }

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    logger.info(`Cloning ${url} to ${repoPath}...`);

    try {
      await this.executeGitClone(url, repoPath, branch);
      logger.success(`Successfully cloned ${repoName}`);
      return { success: true, repoPath };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      logger.error(`Failed to clone ${url}: ${errorMsg}`);
      return { success: false, repoPath, error: errorMsg };
    }
  }

  private extractRepoName(url: string): string {
    const match = url.match(/\/([^\/]+?)(\.git)?$/);
    if (!match) {
      throw new Error(`Cannot extract repo name from URL: ${url}`);
    }
    return match[1];
  }

  private executeGitClone(url: string, targetPath: string, branch?: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const args = ['clone'];

      if (branch) {
        args.push('--branch', branch);
      }

      args.push(url, targetPath);

      const gitProcess = spawn('git', args, {
        stdio: ['ignore', 'pipe', 'pipe']
      });

      let stderr = '';

      gitProcess.stderr?.on('data', (data) => {
        stderr += data.toString();
      });

      gitProcess.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          reject(new Error(`git clone exited with code ${code}: ${stderr}`));
        }
      });

      gitProcess.on('error', (error) => {
        reject(error);
      });
    });
  }

  async cloneMultiple(repos: CloneOptions[]): Promise<CloneResult[]> {
    const results: CloneResult[] = [];

    for (const repo of repos) {
      const result = await this.clone(repo);
      results.push(result);
    }

    return results;
  }
}
