// inject.js
const url = new URL(window.location.href);
if (url.searchParams.has('debug')) {
    url.searchParams.delete('debug');
} else {
    url.searchParams.set('debug', '1');
}
window.location.href = url.toString();