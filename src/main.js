/* Application entry point wiring the presentation stylesheet and interactive deck engine. */

import './styles/presentation.css';
import { PresentationDeck } from './components/deck.js';

const root = document.getElementById('app');

if (root) {
  new PresentationDeck(root);
}
