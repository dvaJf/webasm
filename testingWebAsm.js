import { simd, referenceTypes, exceptionsFinal, threads } from "https://unpkg.com/wasm-feature-detect?module";

async function testwebasm() {
    const result = {
        simd: false,
        referenceTypes: false,
        exceptions: false,
        threads: false
    }
    if (typeof WebAssembly !== "object") {
        return result;
    }
    simd().then(supported => {
    if (supported) {
        result.simd=true;
    }}) 
    referenceTypes().then(supported => {
    if (supported) {
        result.referenceTypes=true;
    }}) 
    exceptionsFinal().then(supported => {
    if (supported) {
        result.exceptions=true;;
    }}) 

    threads().then(supported => {
    if (supported) {
        result.threads=true;;
    }}) 

    return result;
}

testwebasm().then(console.log);