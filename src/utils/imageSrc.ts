export function imageSrc(
  url: string,
  size:
    | 'large2x'
    | 'large'
    | 'medium'
    | 'small'
    | 'portrait'
    | 'landscape'
    | 'tiny',
) {
  if (!url.includes('images.pexels.com')) return url;

  switch (size) {
    case 'large2x':
      return `${url}?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;
    case 'large':
      return `${url}?auto=compress&cs=tinysrgb&h=650&w=940`;
    case 'medium':
      return `${url}?auto=compress&cs=tinysrgb&h=350`;
    case 'small':
      return `${url}?auto=compress&cs=tinysrgb&h=130`;
    case 'portrait':
      return `${url}?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800`;
    case 'landscape':
      return `${url}?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;
    case 'tiny':
      return `${url}?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=280`;
    default:
      return url;
  }
}
