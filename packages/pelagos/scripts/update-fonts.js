'use strict';

const {readFile} = require('node:fs/promises');
const {join} = require('node:path');

const {parse} = require('yaml');

const {writeFormatted, fail} = require('./write-formatted');

const IN = join(__dirname, '../defs/fonts.yaml');
const LESS = join(__dirname, '../less/fonts.less');

const HEADER = [
	'// This file was generated from defs/fonts.yaml',
	'// it will be re-generated on commit, to generate manually run `npm run update-fonts`',
	'',
	'// stylelint-disable @bluecateng/property-strict-value',
	'',
];

readFile(IN, 'utf8')
	.then((yamlText) => {
		const {rootFont, families, fonts} = parse(yamlText);
		return writeFormatted(
			LESS,
			HEADER.concat(
				`@root-font:{font:${rootFont}};`,
				Object.entries(fonts).map(
					([
						key,
						{
							deprecated,
							specs: {fontFamily, fontSize, lineHeight, fontWeight, letterSpacing},
						},
					]) =>
						deprecated
							? `\n/** @deprecated */\n@${key}:{font-size:${fontSize};font-weight:${fontWeight};${
									lineHeight ? `line-height:${lineHeight}` : ''
								}};`
							: families[fontFamily].default
								? `@${key}:{font-size:${fontSize};line-height:${lineHeight};font-weight:${fontWeight};letter-spacing:${letterSpacing}};`
								: `@${key}:{font:${fontWeight} ${fontSize}/${lineHeight} ${families[fontFamily].css};letter-spacing:${letterSpacing}};`
				),
				''
			).join('\n')
		);
	})
	.catch(fail);
