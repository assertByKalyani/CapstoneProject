import * as allure from 'allure-js-commons';

export async function step(
  name: string,
  action: any
) {

  await allure.step(name, async () => {

    await action();

  });
}