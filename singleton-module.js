const Config = (() => {
  let instance;
  function create() {
    return { apiUrl: "https://api.example.com" };
  }
  return { get: () => instance || (instance = create()) };
})();
