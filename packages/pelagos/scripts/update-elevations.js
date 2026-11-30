'use strict';

const {readFileSync} = require('fs');
const {join} = require('path');

const {parse} = require('yaml');

const {writeFormatted, fail} = require('./write-formatted');

const IN = join(__dirname, '../defs/elevations.yaml');
const LESS = join(__dirname, '../less/elevations.less');

const HEADER = [
	'// This file was generated from defs/elevations.yaml',
	'// it will be re-generated on commit, to generate manually run `npm run update-elevations`',
	'',
];

const elevations = Object.entries(parse(readFileSync(IN, 'utf8')));

writeFormatted(
	LESS,
	HEADER.concat(
		elevations.map(
			([key, {bg, shadow, zIndex}]) =>
				`@${key}: {
	background-color: var(--${bg});
	box-shadow: var(--${shadow});
	z-index: ${zIndex};
};`
		),
		''
	).join('\n')
).catch(fail);
