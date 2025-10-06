import { Deployer } from "@matterlabs/hardhat-zksync";
import { HardhatRuntimeEnvironment } from "hardhat/types";
import { Wallet } from "zksync-ethers";

export default async function (hre: HardhatRuntimeEnvironment) {
  // Initialize the wallet.
  const wallet = new Wallet(process.env.WALLET_PRIVATE_KEY);

  // Create deployer object and load the artifact of the contract we want to deploy.
  const deployer = new Deployer(hre, wallet);

  // Load contract
  const artifact = await deployer.loadArtifact("PointlessOftLens");

  const pointlessContract = await deployer.deploy(artifact, [ "pointless","pointless","0x5c6cfF4b7C49805F8295Ff73C204ac83f3bC4AE7","0xF3FB5608C5FAF476E48fA3639224753AA51F440e" ]);

  // Show the contract info.
  console.log(
    `${
      artifact.contractName
    } was deployed to ${await pointlessContract.getAddress()}`
  );
}