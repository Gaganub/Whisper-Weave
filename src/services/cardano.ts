import { bech32 } from 'bech32';

export const connectWallet = async (): Promise<string | null> => {
    try {
        let cardano = (window as any).cardano;

        // Retry for injection
        for (let i = 0; i < 20; i++) {
            if (cardano) break;
            await new Promise(resolve => setTimeout(resolve, 100));
            cardano = (window as any).cardano;
        }

        if (!cardano) {
            console.error("Cardano object not found");
            return "ERROR_NO_CARDANO";
        }

        const supportedWallets = ['lace', 'nami', 'eternl', 'yoroi', 'typhoncip30', 'flint', 'gerowallet'];
        const availableWallets = supportedWallets.filter(w => cardano[w]);

        if (availableWallets.length === 0) {
            console.error("No supported wallets found");
            return "ERROR_NO_WALLETS_FOUND";
        }

        let lastError = null;
        // Prioritize Nami and Lace if available
        const sortedWallets = availableWallets.sort((a, b) => {
            if (a === 'nami') return -1;
            if (b === 'nami') return 1;
            if (a === 'lace') return -1;
            if (b === 'lace') return 1;
            return 0;
        });

        for (const walletName of sortedWallets) {
            try {
                console.log(`Connecting to ${walletName} via native CIP-30...`);
                const api = await cardano[walletName].enable();

                // Get used addresses (returns array of hex strings)
                const usedAddresses = await api.getUsedAddresses();
                let hexAddress = null;

                if (usedAddresses && usedAddresses.length > 0) {
                    hexAddress = usedAddresses[0];
                } else {
                    // Fallback to unused addresses if no used ones
                    const unusedAddresses = await api.getUnusedAddresses();
                    if (unusedAddresses && unusedAddresses.length > 0) {
                        hexAddress = unusedAddresses[0];
                    }
                }

                if (hexAddress) {
                    console.log("Got hex address:", hexAddress);
                    // Convert hex to bytes
                    const addressBytes = new Uint8Array(hexAddress.match(/.{1,2}/g)!.map((byte: string) => parseInt(byte, 16)));

                    // Encode to bech32 (addr_test for preprod/testnet, addr for mainnet)
                    // We'll try to detect or just default to 'addr_test' since we are in dev
                    // A proper implementation would parse the header to check network ID
                    // Network ID is in the first byte (lower 4 bits). 0 = testnet, 1 = mainnet.
                    const networkId = addressBytes[0] & 0b00001111;
                    const prefix = networkId === 1 ? 'addr' : 'addr_test';

                    const words = bech32.toWords(addressBytes);
                    const bech32Address = bech32.encode(prefix, words, 200); // 200 limit for long addresses

                    console.log(`Connected to ${walletName}: ${bech32Address}`);
                    return bech32Address;
                } else {
                    console.warn(`Wallet ${walletName} enabled but no addresses found.`);
                }

            } catch (err: any) {
                console.warn(`Failed to connect to ${walletName}:`, err);
                lastError = err.message || err.toString();
            }
        }

        if (lastError) {
            return `ERROR_CONNECTION_FAILED: ${lastError}`;
        }

        return null;
    } catch (e: any) {
        console.error("Error in connectWallet:", e);
        return `ERROR_UNKNOWN: ${e.message || e.toString()}`;
    }
};

// Placeholder for getBalance if needed later, or remove if unused
export const getBalance = async () => {
    return 0n;
};
