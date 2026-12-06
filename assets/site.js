// The landing page is home.md, so README.md can describe the repository.
// markdown-pages.js renders the page only after its libraries have loaded,
// so setting the options here, right after markdown-pages.js, is in time.
window.MarkdownPages.homeUrl = 'home.md';

// British English is the default language (files without a suffix);
// German translations are the files ending in -de, e.g. home-de.md,
// shown with ?lang=de. The language is only taken from the URL.
window.MarkdownPages.languages = ['en-GB', 'de'];
window.MarkdownPages.languageNames = { 'en-GB': 'English', de: 'Deutsch' };
