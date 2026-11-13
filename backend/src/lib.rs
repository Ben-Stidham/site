use std::fmt;
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn return_str(inp: String) -> String {
    return inp;
}
