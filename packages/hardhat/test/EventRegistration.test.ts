import { expect } from "chai";
import { network } from "hardhat";

describe("EventRegistration", function () {
  async function deployContract() {
    const { ethers } = await network.connect();

    const [participant] = await ethers.getSigners();

    const contract = await ethers.deployContract("EventRegistration");
    await contract.waitForDeployment();

    return { contract, participant };
  }

  it("Should register a participant", async function () {
    const { contract, participant } = await deployContract();

    await (await contract.register()).wait();

    expect(await contract.isRegistered(participant.address)).to.equal(true);
    expect(await contract.getParticipantCount()).to.equal(1n);
  });

  it("Should emit ParticipantRegistered", async function () {
    const { contract, participant } = await deployContract();

    await expect(contract.register()).to.emit(contract, "ParticipantRegistered").withArgs(participant.address);
  });

  it("Should reject duplicate registration", async function () {
    const { contract } = await deployContract();

    await (await contract.register()).wait();

    await expect(contract.register()).to.be.revertedWith("Already registered");
  });
});
