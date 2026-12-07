// JSX-like templates without a build step: html`<div className=${x}>...</div>`
import React from "react";
import htm from "htm";

export const html = htm.bind(React.createElement);
