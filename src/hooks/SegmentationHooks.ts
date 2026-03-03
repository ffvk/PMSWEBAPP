import { parse } from 'nrrd-js';
import { Buffer } from 'buffer';
import pako from "pako";

(window as any).Buffer = Buffer;

const isSegmentedNRRD = async (file: File): Promise<boolean> => {
    try {
        const buffer = await file.arrayBuffer();
        const data = new Uint8Array(buffer);

        let parsed;
        try {
            parsed = parse(Buffer.from(data));
        } catch (err: any) {
            if (err.message?.includes("Unsupported NRRD encoding: gzip")) {
                const decompressed = pako.ungzip(data);
                parsed = parse(Buffer.from(decompressed));
            } else {
                throw new Error(`NRRD parsing failed: ${err.message}`);
            }
        }

        const isSegmentation = parsed?.data?.length > 0 &&
            parsed?.type?.toLowerCase() === "short" &&
            parsed?.dimension === 3;

        return isSegmentation;
    } catch (err: any) {
        throw new Error(`Failed to check NRRD segmentation: ${err.message}`);
    }
};
export default isSegmentedNRRD;