function once<T>(loader: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | null = null;
  return () => {
    if (!promise) {
      promise = loader().catch((err) => {
        promise = null;
        throw err;
      });
    }
    return promise;
  };
}

export const loadServicesPage = once(() => import('../pages/Services').then((m) => ({ default: m.Services })));
export const loadCyberSecurityPage = once(() => import('../pages/CyberSecurity').then((m) => ({ default: m.CyberSecurity })));
export const loadServiceDetailPage = once(() => import('../pages/ServiceDetail').then((m) => ({ default: m.ServiceDetail })));
export const loadPreBuildsPage = once(() => import('../pages/PreBuilds').then((m) => ({ default: m.PreBuilds })));
export const loadProductDetailPage = once(() => import('../pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
export const loadPortfolioPage = once(() => import('../pages/Portfolio').then((m) => ({ default: m.Portfolio })));
export const loadProjectDetailPage = once(() => import('../pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })));
export const loadAboutPage = once(() => import('../pages/About').then((m) => ({ default: m.About })));
export const loadContactPage = once(() => import('../pages/Contact').then((m) => ({ default: m.Contact })));
export const loadPolicyPage = once(() => import('../pages/Policy').then((m) => ({ default: m.Policy })));
export const loadNotFoundPage = once(() => import('../pages/NotFound').then((m) => ({ default: m.NotFound })));

export function prefetchRoute(to: string): void {
  const path = to.split('?')[0].split('#')[0];
  if (path === '/services') {
    void loadServicesPage();
  } else if (path.startsWith('/services/')) {
    void loadServiceDetailPage();
  } else if (path === '/cyber-security') {
    void loadCyberSecurityPage();
  } else if (path.startsWith('/cyber-security/')) {
    void loadServiceDetailPage();
  } else if (path === '/pre-builts' || path === '/pre-builds') {
    void loadPreBuildsPage();
  } else if (path.startsWith('/pre-builts/') || path.startsWith('/pre-builds/')) {
    void loadProductDetailPage();
  } else if (path === '/portfolio') {
    void loadPortfolioPage();
  } else if (path.startsWith('/portfolio/')) {
    void loadProjectDetailPage();
  } else if (path === '/about') {
    void loadAboutPage();
  } else if (path === '/contact') {
    void loadContactPage();
  } else if (path.startsWith('/legal/')) {
    void loadPolicyPage();
  }
}
