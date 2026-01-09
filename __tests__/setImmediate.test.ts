import { promisify } from 'util';

test('setImmediate promisify works', async () => {
  const setImmediatePromise = promisify(setImmediate);
  // This triggers patchedSetImmediatePromise which infinitely recurses
  await setImmediatePromise();
  expect(true).toBe(true);
});
