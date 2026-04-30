// src/utils.js
import Web3 from "web3";
import DMed from "./contracts/DMed.json"; // must exist: src/contracts/DMed.json
export const getWeb3 = () => {
  return new Promise((resolve, reject) => {
    const onLoad = async () => {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        try {
          await window.ethereum.enable();
          resolve(web3);
        } catch (error) {
          reject(error);
        }
      } else if (window.web3) {
        const web3 = window.web3;
        console.log("Injected web3 detected.");
        resolve(web3);
      } else {
        reject(new Error("Please install MetaMask and connect to Ganache network."));
      }
    };
    onLoad();
  });
};
export const getContract = async (web3) => {
  const networkId = await web3.eth.net.getId();
  console.log("web3 networkId:", networkId);
  const deployedNetwork = DMed.networks[networkId] || DMed.networks["5777"] || null;
  console.log("deployedNetwork from DMed.json:", deployedNetwork);
  if (!deployedNetwork || !deployedNetwork.address) {
    throw new Error(
      `DMed contract not found for network ${networkId}. Did you run truffle migrate on this network?`
    );
  }
  const contract = new web3.eth.Contract(DMed.abi, deployedNetwork.address);
  console.log("Contract instance ready at:", deployedNetwork.address);
  return contract;
};
