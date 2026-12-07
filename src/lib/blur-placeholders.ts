import type React from "react";
/**
 * Tiny blurred previews (LQIP) shown while each photo loads, like BlurHash but
 * without extra JavaScript: a 16 px version of the photo, blurred with an SVG
 * filter and used as the <img> background. Generated from the files in /public.
 * If you replace one of these photos, ask for this file to be regenerated.
 */
const PREVIEWS: Record<string, { w: number; h: number; data: string }> = {
  "/hero-venugopal-bere.webp": {
    w: 16,
    h: 20,
    data: "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAwCdASoQABQAPu1kqk4ppaQiMAgBMB2JQBOgAw9EZ6EloTBbFYAA/vDOvq6MLcCWcMwHvbN7iyzSPWJUsHa/7CoZ/d02O3W+quaEC6JBQxgL1G/b5Fodrm+hSlfGNuJTNbTbQQa4zgAA",
  },
  "/about-venugopal-bere.webp": {
    w: 16,
    h: 21,
    data: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoQABUAPu1iqU2ppaOiMAgBMB2JYwC06Bula78Mu19dAAD+8N+v8qQ9a9YBnG075q3xcwtyZnSlWG7t76ITIrFO6pf5FA1rnTbww0wA",
  },
  "/author.webp": {
    w: 16,
    h: 24,
    data: "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAADwBACdASoQABgAPu1iqU2ppaOiMAgBMB2JaAC7MoEUeERaMPp7ggKn17CWtckqO8AA/rUz1UjJyUGK5mcT+kxreMJYgssBwy6loPkLz2P3W+ddXNW7vStdOb5pKBpd1qI63gRATqY4zWSbvjnErsu0vl3oBzQW7vwY0Gp8U3QcT9J3j0JL9Mug5/lI4J2tk3jsHR4GEfs3KeYQyGCJppoHB2Bv/BatZ5o6pzGh7TSIBSYch5SZ1IZKTpXIVmBK6xQAAA==",
  },
  "/images/pdfs/volume-1-cover.webp": {
    w: 16,
    h: 22,
    data: "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAwCdASoQABYAPu1iqU2ppaOiMAgBMB2JQBadBaEzTDIAAP7u2TjosD09Nn09eaKYyysXNIHwpeFtWSLnM7HvvoZUNbu5DLJgYdha/wpAAA==",
  },
  "/mnr.webp": {
    w: 16,
    h: 15,
    data: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABQAgCdASoQAA8AA4BaJbACdIDc2UASaROPkkAA/vc+JPPjBfZFtW7FscLvduHYMPeRTxwyD8TGzujUX0bK1XORvQE0yoz9FKbfvAGj0KEcRK1P8Boi9DZgvWWgNS+zsKw+cS58VMGTtT7CRYfNS+ls9tKGAJyciThwfcbMUB1AAA==",
  },
  "/images/training/photo-1.webp": {
    w: 16,
    h: 28,
    data: "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAAAQBACdASoQABwAPu1iqU2ppaOiMAgBMB2JZQDE2YvCuXKshaUCDtRyQAD90UhedFmmTjmL2DX65ljQPnpH+79tElHXaxnmmioVnrA5z79j8TybHzDOjNvpDGt1iDNeKBCbfRu/bOH8zVNkDtgM0WrErP7lt7+nFQao7INkEzlIy8v9+Q0OAr74rv/XgV79Gaxf+YuTjcSufFbWd85VChjejwKKj7n17RPIDoHP9XjXCAKQ7T6VBrjW3Qln0yra6gMVtX387rQrLRma0ayVZyzMAAA=",
  },
  "/images/training/photo-2.webp": {
    w: 16,
    h: 7,
    data: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACwAQCdASoQAAcAA4BaJZQAAjtpwF0AAOAsli8owEFsNzMrCtXhk+rKdXy+qkvWmVEpsbsehkzdM26vj/rTpLws6qBrGMI8iW/TOzgAAAA=",
  },
  "/images/training/photo-3.webp": {
    w: 16,
    h: 7,
    data: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAcAA4BaJZQAAo8MwLZQAP7brBs2AleP4zeZKm7ChOBq9CiEfeCet3TaK5CTpG3KqbVST6wZVgLOxgnHegAA",
  },
  "/images/training/photo-4.webp": {
    w: 16,
    h: 36,
    data: "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAABwBACdASoQACQAPulgp02pJaOiNVgIASAdCWcAxNhFXyjksMUa5MkyocBEAAD+7FH4jpf5J9JoaQK3ZHusxugejI+fi5UG+0Nw2djmqJnnjDcz+eseCNtVV53ZbsCBG8Wd2uaS/57PwXuPze4/+lWEr0UYTUC+aYFNkaTqZrKVJOI9kiIC4BJCFNQL6JML5ofI3rieWIAAAA==",
  },
  "/images/training/photo-5.webp": {
    w: 16,
    h: 12,
    data: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAwAA4BaJYwCw7EPPApWIVvJAAD6nFzdS21aRJAN5niEnUWT7/uuUb7XEMxGvAuez5HhWYH/05wu8D9CNFSvAYhkt/hiaYZYiq9qug4wAAAA",
  },
  "/images/training/photo-6.webp": {
    w: 16,
    h: 7,
    data: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoQAAcAA4BaJYwCdAEPbrfnHoAA/eJ/guftlxCe7XDQwFRDk/shLvm0meV5EejT7Zk1sP5hIshhSHLlZiD284kATYAAAA==",
  },
};

export function blurStyle(src: string): React.CSSProperties | undefined {
  const p = PREVIEWS[src];
  if (!p) return undefined;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" preserveAspectRatio="none"><filter id="b" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.2"/><feComponentTransfer><feFuncA type="discrete" tableValues="1 1"/></feComponentTransfer></filter><image href="${p.data}" width="100%" height="100%" preserveAspectRatio="none" filter="url(#b)"/></svg>`;
  return {
    backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`,
    backgroundSize: "cover",
    backgroundPosition: "center top",
  };
}
