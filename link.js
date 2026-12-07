document.querySelectorAll('a[href]').forEach(link => {
    if (
        (link.protocol === 'http:' ||
         link.protocol === 'https:') &&
        (link.origin !== window.location.origin ||
         /\.pdf$/i.test(link.pathname))
    ) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    }
});
