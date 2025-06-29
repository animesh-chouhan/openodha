export function sleep(t: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, t);
  });
}

// https://stackoverflow.com/a/21125098
export function getCookie(name: string) {
  const regex = new RegExp(`(^| )${name}=([^;]+)`);
  const match = document.cookie.match(regex);
  if (match) {
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match#return_value
    // match[2] returns the 2nd group of match
    return match[2];
  }
  return null;
}
