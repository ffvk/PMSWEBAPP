import { atomWithStorage } from 'jotai/utils';

// export const converterTypeAtom = atom<string>('');
export const converterTypeAtom = atomWithStorage<string>('selectedConverterType', '');
