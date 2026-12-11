export function imageSrc(
  url: string,
  size:
    | 'medium'
    | 'landscape'
) {
  if (!url.includes('images.pexels.com')) return url;

  switch (size) {
    case 'medium':
      return `${url}?auto=compress&cs=tinysrgb&h=350`;
    case 'landscape':
      return `${url}?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;
    default:
      return url;
  }
}