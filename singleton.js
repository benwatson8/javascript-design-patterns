const Singleton = (() => {
  let instance;
  return {
    getInstance: () => instance || (instance = {})
  };
})();
