export async function wait(timeout: number = 500) {
  return new Promise((res) => {
    setTimeout(() => {
      res(true);
    }, timeout);
  });
}
