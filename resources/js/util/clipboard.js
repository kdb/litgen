export function copyToClipboard (text) {
    const $body = document.querySelector('body')
    const $tempInput = document.createElement('input')
    $body.appendChild($tempInput);
    $tempInput.setAttribute('value', text)
    $tempInput.select();
    document.execCommand('copy');
    $body.removeChild($tempInput);
}