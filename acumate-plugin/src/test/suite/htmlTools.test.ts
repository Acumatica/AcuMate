import { execFileSync } from 'child_process';
import * as path from 'path';
import { describe, it } from 'mocha';

describe('bundled HTML tools', () => {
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
