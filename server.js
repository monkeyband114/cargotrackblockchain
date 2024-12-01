const { error } = require("console");
const express = require("express");
const { Web3 } = require("web3");
const fs = require("fs");
const path = require("path");
const { fileURLToPath } = require("url");
require("dotenv").config();

const app = express();
app.use(express.json());

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const INFURA_PROJECT_ID = process.env.INFURA_PROJECT_ID;
const PRIVATE_KEY =
  "0x60444ea849ffe5bf49df336d551f99f524d0a1abdd0f8eaef316d79fff6201a3";
const web3 = new Web3(
  new Web3.providers.HttpProvider(
    `https://sepolia.infura.io/v3/${INFURA_PROJECT_ID}`,
  ),
);
const account = web3.eth.accounts.privateKeyToAccount(PRIVATE_KEY);
web3.eth.accounts.wallet.add(account);

const contractABI = [
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "string",
        name: "id",
        type: "string",
      },
      {
        indexed: false,
        internalType: "string",
        name: "status",
        type: "string",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "lat",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "lng",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "eta",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "distanceTraveled",
        type: "uint256",
      },
    ],
    name: "CargoUpdated",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "_id",
        type: "string",
      },
      {
        internalType: "string",
        name: "_status",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "_lat",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_lng",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_eta",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_distanceTraveled",
        type: "uint256",
      },
    ],
    name: "addCargo",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "_tracker",
        type: "address",
      },
    ],
    name: "authorizeTracker",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    name: "authorizedTrackers",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    name: "cargoIds",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    name: "cargos",
    outputs: [
      {
        internalType: "string",
        name: "id",
        type: "string",
      },
      {
        internalType: "string",
        name: "status",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "lat",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "lng",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "eta",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "distanceTraveled",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getAllCargoIds",
    outputs: [
      {
        internalType: "string[]",
        name: "",
        type: "string[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "_id",
        type: "string",
      },
    ],
    name: "getCargo",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
      {
        internalType: "string",
        name: "",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getCargoCount",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "_tracker",
        type: "address",
      },
    ],
    name: "revokeTracker",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "_id",
        type: "string",
      },
      {
        internalType: "string",
        name: "_status",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "_lat",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_lng",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_eta",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_distanceTraveled",
        type: "uint256",
      },
    ],
    name: "updateCargo",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

const contract = new web3.eth.Contract(contractABI, CONTRACT_ADDRESS);

// Middleware to check wallet address
const checkWalletAddress = (req, res, next) => {
  const walletAddress = req.headers["x-wallet-address"];
  if (!walletAddress) {
    return res
      .status(401)
      .json({ error: "Unauthorized: No wallet address provided" });
  }
  req.walletAddress = walletAddress;
  next();
};

app.post("/api/cargo", checkWalletAddress, async (req, res) => {
  try {
    const { id, status, lat, lng, eta, distanceTraveled } = req.body;
    const tx = await contract.methods
      .addCargo(id, status, lat, lng, eta, distanceTraveled)
      .send({ from: account.address });
    res.status(201).json({
      message: "Cargo created successfully",
      transactionHash: tx.transactionHash,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/cargo/:id", checkWalletAddress, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, lat, lng, eta, distanceTraveled } = req.body;
    const tx = await contract.methods
      .updateCargo(id, status, lat, lng, eta, distanceTraveled)
      .send({ from: account.address });
    res.json({
      message: "Cargo updated successfully",
      transactionHash: tx.transactionHash,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/cargo/:id", checkWalletAddress, async (req, res) => {
  try {
    const cargoId = req.params.id;
    const result = await contract.methods
      .getCargo(cargoId)
      .call({ from: req.walletAddress });

    // Convert BigInt values to strings
    const cargo = {
      id: result[0],
      status: result[1],
      lat: result[2].toString(),
      lng: result[3].toString(),
      eta: result[4].toString(),
      distanceTraveled: result[5].toString(),
    };
    console.log("cargos:", cargo);
    res.json(cargo);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Error fetching cargo data", message: error.message });
  }
});

app.get("/api/cargo", checkWalletAddress, async (req, res) => {
  try {
    // Fetch all cargo IDs (you might need to implement this method in your smart contract)
    const cargoIds = await contract.methods
      .getAllCargoIds()
      .call({ from: req.walletAddress });

    const cargos = await Promise.all(
      cargoIds.map(async (id) => {
        const result = await contract.methods
          .getCargo(id)
          .call({ from: req.walletAddress });
        return {
          id: result[0],
          status: result[1],
          lat: result[2].toString(),
          lng: result[3].toString(),
          eta: result[4].toString(),
          distanceTraveled: result[5].toString(),
        };
      }),
    );
    console.log("cargos:", cargos);
    res.json(cargos);
  } catch (error) {
    console.error(error);
    console.log(error);
    res.status(500).json({ error: "Error fetching cargo data" });
  }
});

app.post("/api/authorize", checkWalletAddress, async (req, res) => {
  try {
    const { address } = req.body;
    const tx = await contract.methods
      .authorizeTracker(address)
      .send({ from: account.address });
    res.json({
      message: "Authorization successful",
      transactionHash: tx.transactionHash,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/revoke", checkWalletAddress, async (req, res) => {
  try {
    const { address } = req.body;
    const tx = await contract.methods
      .revokeTracker(address)
      .send({ from: account.address });
    res.json({
      message: "Authorization revoked",
      transactionHash: tx.transactionHash,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// app.get("/api/cargo", checkWalletAddress, async (req, res) => {
//   try {
//     // In a real-world scenario, you would fetch this data from your smart contract
//     // For now, we'll return mock data
//     const mockCargos = [
//       {
//         id: "CARGO001",
//         status: "In Transit",
//         lat: 9.082,
//         lng: 8.6753,
//         eta: Date.now() + 86400000,
//         distanceTraveled: 500,
//       },
//       {
//         id: "CARGO002",
//         status: "Delivered",
//         lat: 6.5244,
//         lng: 3.3792,
//         eta: Date.now() - 86400000,
//         distanceTraveled: 1000,
//       },
//       {
//         id: "CARGO003",
//         status: "Processing",
//         lat: 7.3775,
//         lng: 3.947,
//         eta: Date.now() + 172800000,
//         distanceTraveled: 200,
//       },
//     ];
//     res.json(mockCargos);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
