import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { connectWallet } from '../services/cardano';

interface WalletContextType {
    walletAddress: string | null;
    isConnecting: boolean;
    connect: () => Promise<void>;
    disconnect: () => void;
    isConnected: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [walletAddress, setWalletAddress] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    // Check for existing connection on mount (optional, but good for persistence)
    // For now, we'll start disconnected to be safe, or we could check local storage
    useEffect(() => {
        const storedAddress = localStorage.getItem('wallet_address');
        if (storedAddress) {
            setWalletAddress(storedAddress);
        }
    }, []);

    const connect = async () => {
        setIsConnecting(true);
        try {
            const address = await connectWallet();
            if (address && !address.startsWith("ERROR")) {
                setWalletAddress(address);
                localStorage.setItem('wallet_address', address);
            } else {
                // Handle specific errors
                if (address === "ERROR_NO_CARDANO") {
                    alert("Cardano not found. Please make sure you have a Cardano wallet extension installed and enabled.");
                } else if (address === "ERROR_NO_WALLETS_FOUND") {
                    alert("No supported wallets detected. Please install Lace, Nami, or Eternl and ensure they are enabled.");
                } else if (address && address.startsWith("ERROR_CONNECTION_FAILED")) {
                    alert(`Connection failed: ${address.split(": ")[1]}`);
                } else if (address && address.startsWith("ERROR_UNKNOWN")) {
                    alert(`An unknown error occurred: ${address.split(": ")[1]}`);
                } else {
                    alert("Failed to connect to wallet. Please try again.");
                }
            }
        } catch (error) {
            console.error("Wallet connection failed:", error);
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnect = () => {
        setWalletAddress(null);
        localStorage.removeItem('wallet_address');
    };

    return (
        <WalletContext.Provider value={{
            walletAddress,
            isConnecting,
            connect,
            disconnect,
            isConnected: !!walletAddress
        }}>
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};
