// Resolve old WordPress query links such as /?p=123 and /index.php?page_id=10.
(async () => {
  const siteRoot = new URL("../", document.currentScript.src);
  const current = new URL(location.href);
  if (current.pathname !== siteRoot.pathname &&
      current.pathname !== new URL("index.php", siteRoot).pathname) return;

  const param = ["p", "page_id", "cat"].find(key => current.searchParams.has(key));
  const id = param && current.searchParams.get(param);
  if (!id || !/^[1-9]\d*$/.test(id)) return;

  try {
    const response = await fetch(new URL("wp-routes.json", siteRoot));
    if (!response.ok) return;
    const routes = await response.json();
    const group = param === "cat" ? routes.categories : routes.posts;
    const path = group?.[id];
    if (typeof path !== "string" || !/^\/(?!\/)/.test(path)) return;

    const target = new URL(path.slice(1), siteRoot);
    if (target.origin !== siteRoot.origin ||
        !target.pathname.startsWith(siteRoot.pathname)) return;
    target.hash = current.hash;
    location.replace(target.href);
  } catch {
    // Leave the home or 404 page available when a route cannot be resolved.
  }
})();
