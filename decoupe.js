// Découper et reconnaître les textes de la même façon partout : à l'écran, à voix haute (voix.js) et à l'enregistrement (outils/voix-textes.mjs).
window.TEXTES_VOIX = (() => {
  "use strict";
  // Deux écritures de la même phrase ont la même clé : « Tea », « tea » et « tea. » se disent pareil.
  const cleVoix = (t) => t.toLowerCase().replace(/[“”"«»¡¿]/g, "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[\s.…,;:]+$/, "").trim();
  const phrasesLecture = (t) => (t.match(/(?:[^.!?]|\.(?=\d|m\.))+(?:[.!?]+[’'”"»]*|$)/g) || [t]).map((p) => p.trim()).filter(Boolean);
  // Une réponse en français (« Seulement la robe ») ne se lit pas avec une voix espagnole : on ne lit que ce qui est sûrement de l'espagnol.
  // choix : toutes les réponses de la question. Au moindre signe de français, on se tait.
  const FRANCAIS = /[àâçèêëîïôœùû’']|(^|[^\p{L}])(le|les|des|du|et|est|sont|il|elle|ils|elles|je|tu|au|aux|avec|sans|dans|sur|chez|pas|oui|mais|qui|une|sa|ses|leur|deux|trois|quatre|six|sept|huit|neuf|heures|vous|nous)(?!\p{L})/iu;
  const ESPAGNOL = /[ñáíóú¿¡]|(^|[^\p{L}])(el|los|las|una|un|es|está|están|estoy|eres|soy|tengo|tiene|tienes|hay|muy|con|mi|mis|su|sus|tu|gusta|gustan|yo|al|del|en|ella|quiero|hace|voy|por|a|y|buenos|buenas|roja|rojo)(?!\p{L})/iu;
  const espagnol = (reponse, choix = []) => /^[\p{L} ,.!?¡¿-]+$/u.test(reponse) && [reponse, ...choix].some((c) => ESPAGNOL.test(c)) && ![reponse, ...choix].some((c) => FRANCAIS.test(c));
  return { cleVoix, phrasesLecture, espagnol };
})();
