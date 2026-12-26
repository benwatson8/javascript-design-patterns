const api = {
  fetch: (id) => ({ id, name: "Alice" })
};
const cachedApi = new Proxy(api, {
  cache: new Map(),
  get(target, prop) {
    return (...args) => {
      const key = prop + JSON.stringify(args);
      if (this.cache.has(key)) return this.cache.get(key);
      const result = target[prop](...args);
      this.cache.set(key, result);
      return result;
    };
  }
});
