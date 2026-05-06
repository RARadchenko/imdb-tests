function find(rats) {
  let poisonedBottle = 0;
  for (let rat of rats) {
    poisonedBottle += Math.pow(2, rat);
  }
  return poisonedBottle;
}

module.exports = find;