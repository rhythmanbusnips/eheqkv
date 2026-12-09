// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { network } from 'hardhat';
import { shouldBehaveLikeNonces } from './Nonces.behavior';

const {
  ethers,
  networkHelpers: { loadFixture },
} = await network.create();

async function fixture() {
  return { mock: await ethers.deployContract('$Nonces') };
}

describe('Nonces', function () {
  beforeEach(async function () {
    Object.assign(this, await loadFixture(fixture));
  });

  shouldBehaveLikeNonces();
});
