export function getRoute() {
  if (!location.hash) {
    location.hash = "#/courses";
  }

  const hash = location.hash.slice(2);
  const parts = hash.split("/");

  return {
    name: parts[0],
    param: parts[1]
  };
}

export function onRouteChange(callback) {
  window.addEventListener("hashchange", callback);
}