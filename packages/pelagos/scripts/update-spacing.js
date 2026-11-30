'use strict';

const {readFileSync} = require('fs');
const {join} = require('path');

const {parse} = require('yaml');

const {writeFormatted, fail} = require('./write-formatted');

const IN = join(__dirname, '../defs/spacing.yaml');
const LESS = join(__dirname, '../less/spacing.less');

const HEADER = [
	'// This file was generated from defs/spacing.yaml',
	'// it will be re-generated on commit, to generate manually run `npm run update-spacing`',
	'',
];

const spacing = Object.entries(parse(readFileSync(IN, 'utf8')));

writeFormatted(
	LESS,
	HEADER.concat(
		spacing.map(([key, size]) => `@${key}: ${size}px;`),
		''
	).join('\n')
).catch(fail);
