// The emblem's outer frame as points in a unit box (width : height = .7506)
export const shape = [];
const curve = (a, b, c, d) => {
  for (let i = 1; i <= 16; i++) {
    const t = i / 16, u = 1 - t;
    shape.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]));
  }
};
shape.push([.5, 0], [.859, .264]);
curve([.859, .264], [.949, .329], [1, .415], [1, .5]);
curve([1, .5], [1, .588], [.949, .671], [.859, .735]);
shape.push([.5, 1], [.141, .735]);
curve([.141, .735], [.051, .671], [0, .588], [0, .5]);
curve([0, .5], [0, .415], [.051, .329], [.141, .264]);
