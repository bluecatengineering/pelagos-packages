'use strict';

const {writeFile} = require('node:fs/promises');

const {resolveConfig, format} = require('prettier');

/**
 * Formats the text with prettier, using the configuration resolved for the path, and writes it to the path.
 * @param {string} path the output path, its extension selects the prettier parser.
 * @param {string} text the text to format.
 * @returns {Promise<void>}
 */
const writeFormatted = (path, text) =>
	resolveConfig(path)
		.then((options) => format(text, {...options, filepath: path}))
		.then((code) => writeFile(path, code));

/**
 * Handles a fatal error of a generator script.
 * @param {Error} error the error.
 */
const fail = (error) => {
	console.error(error);
	process.exit(1);
};

module.exports = {writeFormatted, fail};
