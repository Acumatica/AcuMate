import { execFileSync } from 'child_process';
import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import { describe, it } from 'mocha';
import ts from 'typescript';

describe('bundled HTML tools', () => {
	it('builds the adapter before launching the extension', () => {
		const vscodeDir = path.resolve(__dirname, '../../../.vscode');
		const readConfig = (name: string) => {
			const filePath = path.join(vscodeDir, name);
			const result = ts.parseConfigFileTextToJson(filePath, fs.readFileSync(filePath, 'utf8'));
			assert.ifError(result.error);
			return result.config;
		};
		const launch = readConfig('launch.json').configurations.find(
			(configuration: { name: string }) => configuration.name === 'Run Extension'
		);
		assert.ok(launch);
		const task = readConfig('tasks.json').tasks.find(
			(candidate: { label: string }) => candidate.label === launch.preLaunchTask
		);
		assert.ok(task);
		assert.strictEqual(task.type, 'npm');
		assert.strictEqual(task.script, 'compile');
	});

	it('parses and selects elements without requiring Object.hasOwn', () => {
		const bundle = path.resolve(__dirname, '../../vendor/html-tools.cjs');
		execFileSync(process.execPath, ['-e', `
			const assert = require('assert');
			Object.hasOwn = undefined;
			const { Parser, DomHandler, selectAll } = require(${JSON.stringify(bundle)});
			const handler = new DomHandler();
			new Parser(handler).end('<div><span class="target">hello</span></div>');
			const nodes = selectAll('div > span.target', handler.dom);
			assert.strictEqual(nodes.length, 1);
			assert.strictEqual(nodes[0].children[0].data, 'hello');
		`]);
	});
});
