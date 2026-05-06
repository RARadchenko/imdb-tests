const find = require('./solution');
const assert = require('assert');

describe("Логічна задача", function() {
  it("тести з умови", function() {
    assert.strictEqual(find([1]), 2);
    assert.strictEqual(find([0, 1, 2]), 7);
    assert.strictEqual(find([3, 5, 6, 7, 8, 9]), 1000);
    assert.strictEqual(find([0, 3, 5, 4, 9, 8]), 825);
    assert.strictEqual(find([0, 1, 9, 3, 5]), 555);
    assert.strictEqual(find([0, 1, 2, 3, 4, 6]), 95);
    assert.strictEqual(find([0, 1, 3, 4]), 27);
  });
});