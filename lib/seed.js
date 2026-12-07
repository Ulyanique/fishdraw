function str_to_seed(str) {
  let n = 1;
  for (let i = 0; i < str.length; i++) {
    const value = str.charCodeAt(i) + 1;
    n ^= value << (7 + (i % 5));
    n ^= n << 17;
    n ^= n >> 13;
    n ^= n << 5;
    n = (n >>> 0) % 4294967295;
  }
  return n || 0x5EED;
}

module.exports = { str_to_seed };
