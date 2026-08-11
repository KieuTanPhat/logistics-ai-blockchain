import { expect } from 'chai';
import { ethers } from 'hardhat';

describe('DocumentRegistry', function () {
  it('registers and verifies a document hash', async function () {
    const factory = await ethers.getContractFactory('DocumentRegistry');
    const registry = await factory.deploy();
    await registry.waitForDeployment();

    await registry.registerDocument('DOC001', 'a83f9c71');

    expect(await registry.verifyDocument('DOC001', 'a83f9c71')).to.equal(true);
    expect(await registry.verifyDocument('DOC001', 'bbb222')).to.equal(false);
  });
});

