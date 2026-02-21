export function caesarCipher(str, shift) {
  const shiftChar = (char) => {
    const isUpper = char >= 'A' && char <= 'Z';
    const isLower = char >= 'a' && char <= 'z';

    if (!isUpper && !isLower) return char;

    const base = isUpper ? 65 : 97;
    const charCode = char.charCodeAt(0) - base;
    const shifted = (charCode + shift) % 26;

    return String.fromCharCode(shifted + base);
  };

  return str
    .split('')
    .map(shiftChar)
    .join('');
}
