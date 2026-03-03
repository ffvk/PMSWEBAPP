declare module 'nrrd-js' {
    const parse: (buffer: Buffer) => {
        data: any;
        [key: string]: any;
    };
    export { parse };
}