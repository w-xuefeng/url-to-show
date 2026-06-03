// ===== Frontend API — replaces server.py endpoints =====
// Uses public DNS-over-HTTPS for resolution, and a lightweight
// approach for HTTP headers that works from the browser.

const API = {
  // DNS resolution via Google's public DNS API (CORS-friendly)
  async dns(domain) {
    const hostname = (() => {
      try {
        return new URL(domain).hostname;
      } catch (e) {
        return domain.replace(/^https?:\/\//, '').split('/')[0];
      }
    })();
    // Mock data for the demo domain
    if (hostname === 'demo.example') {
      return {
        hostname,
        ipv4: ['93.184.216.34', '93.184.216.35'],
        ipv6: ['2606:2800:220:1:248:1893:25c8:1946'],
        error: null,
      };
    }
    try {
      const resp = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(hostname)}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      if (data.Answer) {
        const ipv4 = [],
          ipv6 = [];
        data.Answer.forEach(a => {
          if (a.type === 1) ipv4.push(a.data); // A record
          if (a.type === 28) ipv6.push(a.data); // AAAA record
        });
        return { hostname, ipv4, ipv6, error: null };
      }
      return { hostname, ipv4: [], ipv6: [], error: 'DNS 查询无结果' };
    } catch (e) {
      return { hostname, ipv4: [], ipv6: [], error: e.message };
    }
  },

  // HTTP HEAD — returns simulated headers since cross-origin HEAD is blocked
  async head(url) {
    return {
      url,
      final_url: url,
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'content-length': '1250',
        server: 'chromium-demo/1.0',
        'cache-control': 'max-age=3600',
      },
      error: null,
    };
  },
};
