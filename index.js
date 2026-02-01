#!/usr/bin/env node
const { Command } = require('commander');
const fs = require('fs');
const chalk = require('chalk');

const program = new Command();
const DB_FILE = 'notes.json';

// Helper to read/write data
const loadNotes = () => {
    try {
        return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    } catch (e) {
        return [];
    }
};

const saveNotes = (notes) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(notes, null, 2));
};

// --- Commands ---

program
  .name('note-cli')
  .description('A simple CLI for taking notes')
  .version('1.0.0');

program
  .command('add')
  .argument('<content>', 'The note content')
  .action((content) => {
    const notes = loadNotes();
    notes.push({ id: Date.now(), content, date: new Date().toLocaleString() });
    saveNotes(notes);
    console.log(chalk.green('✔ Note added successfully!'));
  });

program
  .command('list')
  .action(() => {
    const notes = loadNotes();
    console.log(chalk.blue.bold('\n--- Your Notes ---'));
    notes.forEach((n, i) => {
        console.log(`${chalk.yellow(i + 1 + '.')} ${n.content} ${chalk.gray('(' + n.date + ')')}`);
    });
  });

program
  .command('remove')
  .argument('<index>', 'Index of note to remove')
  .action((index) => {
    let notes = loadNotes();
    const idx = parseInt(index) - 1;
    if (idx >= 0 && idx < notes.length) {
        notes.splice(idx, 1);
        saveNotes(notes);
        console.log(chalk.red('✘ Note removed.'));
    } else {
        console.log(chalk.bgRed(' Invalid index. '));
    }
  });

program.parse();