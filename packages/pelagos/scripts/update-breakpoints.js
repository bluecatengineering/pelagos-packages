'use strict';

const {readFileSync} = require('fs');
const {join} = require('path');

const {parse} = require('yaml');

const {writeFormatted, fail} = require('./write-formatted');

const IN = join(__dirname, '../defs/breakpoints.yaml');
const LESS = join(__dirname, '../less/breakpoints.less');

const HEADER = [
	'// This file was generated from defs/breakpoints.yaml',
	'// it will be re-generated on commit, to generate manually run `npm run update-breakpoints`',
	'',
	'.breakpoints() {',
];
const FOOTER = [
	'}',
	'',
	'.breakpoint(@name; @content) {',
	'\t// stylelint-disable-next-line media-query-no-invalid -- the value is a variable',
	'\t@media (min-width: .breakpoints[@@name]) {',
	'\t\t@content();',
	'\t}',
	'}',
	'',
];

const breakpoints = Object.entries(parse(readFileSync(IN, 'utf8')));

writeFormatted(
	LESS,
	HEADER.concat(
		breakpoints.map(([key, size]) => `\t@${key}: ${size / 16}rem;`),
		FOOTER
	).join('\n')
).catch(fail);
