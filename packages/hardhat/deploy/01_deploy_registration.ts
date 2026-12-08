import { deployScript, artifacts } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;

    await env.deploy("EventRegistration", {
      account: deployer,
      artifact: artifacts.EventRegistration,
      args: [],
    });
  },
  {
    tags: ["EventRegistration"],
  },
);
