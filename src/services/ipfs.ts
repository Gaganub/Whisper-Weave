import { PinataSDK } from 'pinata';

const PINATA_JWT = import.meta.env.VITE_PINATA_JWT;

let pinata: PinataSDK | undefined;

if (PINATA_JWT) {
    try {
        pinata = new PinataSDK({
            pinataJwt: PINATA_JWT,
            pinataGateway: "gateway.pinata.cloud"
        });
    } catch (e) {
        console.warn("Failed to init Pinata SDK", e);
    }
}

export const uploadFile = async (file: File): Promise<string | undefined> => {
    if (!pinata) {
        console.warn("Pinata SDK not initialized");
        return undefined;
    }

    try {
        // @ts-ignore
        const upload = await pinata.upload.file(file);
        return upload.cid;
    } catch (e) {
        console.error("IPFS upload failed", e);
        return undefined;
    }
};
