import { html } from "./lib/html.js";
import EmiCalculator from "./components/EmiCalculator/index.js";

export default function App() {
  return html`<${EmiCalculator} />`;
}
