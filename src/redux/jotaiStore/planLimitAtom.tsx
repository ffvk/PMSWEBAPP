import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { MeDatType } from "../../data/me-dataType";

export const planLimitExpiredAtom = atom<boolean | undefined>(undefined);
export const trailLimitExpiredAtom = atom<boolean | undefined>(undefined);

export const meAtom = atomWithStorage<MeDatType | null>("me", null);
