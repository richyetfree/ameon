#!/usr/bin/env node
import { Command } from 'commander';
import { cloneCommand } from './commands/clone.js';
import { initCommand } from './commands/init.js';

const program = new Command();

program
  .name('ameon')
  .description('Stand by Me Ameon - Your AI-powered knowledge bridge')
  .version('0.1.0');

program.addCommand(initCommand);
program.addCommand(cloneCommand);

program.parse();
