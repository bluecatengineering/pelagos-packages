'use strict';

const {readFile} = require('node:fs/promises');
const {join} = require('node:path');

const {parse} = require('yaml');

const {writeFormatted, fail} = require('./write-formatted');

const IN = join(__dirname, '../defs/shadows.yaml');
const LESS = join(__dirname, '../less/shadows.less');

const HEADER = [
	'// This file was generated from defs/shadows.yaml',
	'// it will be re-generated on commit, to generate manually run `npm run update-shadows`',
	'',
];

readFile(IN, 'utf8')
	.then((yamlText) => {
		const {levels, umbra, penumbra, ambient} = parse(yamlText);
		return writeFormatted(
			LESS,
			HEADER.concat(
				levels.map(
					(key) =>
						`@shadow-${`${key}`.padStart(2, '0')}: ${umbra[key]} var(--shadow-umbra), ${
							penumbra[key]
						} var(--shadow-penumbra), ${ambient[key]} var(--shadow-ambient);`
				),
				''
			).join('\n')
		);
	})
	.catch(fail);
