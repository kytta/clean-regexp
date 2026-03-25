import {test} from 'uvu';
import * as assert from 'uvu/assert'; // eslint-disable-line node/file-extension-in-import
import m from './index.js';

const testRegex = (regex, flags, expected) => {
	if (!expected) {
		expected = flags;
		flags = '';
	}

	test(`/${regex}/${flags} => /${expected}/${flags}`, () => {
		assert.is(m(regex, flags), expected);
	});
};

testRegex('[0-9]', '\\d');
testRegex('[0-9]', 'ig', '\\d');
testRegex('[^0-9]', '\\D');
testRegex('[a-zA-Z0-9_]', '\\w');
testRegex('[a-zA-Z0-9_]', 'i', '\\w');
testRegex('[a-zA-Z\\d_]', '\\w');
testRegex('[A-Za-z0-9_]', '\\w');
testRegex('[A-Za-z\\d_]', '\\w');
testRegex('[a-z0-9_]', 'i', '\\w');
testRegex('[a-z0-9_]', 'ig', '\\w');
testRegex('[a-z\\d_]', 'i', '\\w');
testRegex('[^a-zA-Z0-9_]', '\\W');
testRegex('[^A-Za-z0-9_]', '\\W');
testRegex('[^a-zA-Z\\d_]', '\\W');
testRegex('[^A-Za-z\\d_]', '\\W');
testRegex('[^a-z0-9_]', 'i', '\\W');
testRegex('[^a-z0-9_]', 'g', '[^a-z0-9_]');
testRegex('[^a-z\\d_]', 'i', '\\W');
testRegex('[a-zA-Z0-9]', '[a-zA-Z0-9]');
testRegex('[0-9]+\\.[^0-9]?\\.[a-zA-Z0-9_]+', '\\d+\\.\\D?\\.\\w+');
testRegex('[0-9]+\\.[^0-9]?\\.[a-zA-Z0-9_]+\\.[^a-z0-9_]', 'i', '\\d+\\.\\D?\\.\\w+\\.\\W');
testRegex('[0-9]+\\.[^0-9]?\\.[a-zA-Z0-9_]+\\.[^a-z0-9_]', 'g', '\\d+\\.\\D?\\.\\w+\\.[^a-z0-9_]');

test('error', () => {
	assert.throws(() => m(98), {message: 'Expected regexp to be of type `string`, got `number`'});
	assert.throws(() => m('[0-9]', {}), {message: 'Expected flags to be of type `string`, got `object`'});
});

test.run();
