import { bech32 } from '@scure/base';

import config from 'configs/app';
import bytesToHex from 'lib/bytesToHex';
import hexToBytes from 'lib/hexToBytes';

const ZETA_BECH32_PREFIX = 'zeta';
const BECH_32_SEPARATOR = '1';
const DATA_PART_REGEXP = /^[\da-z]{38}$/;

/**
 * Checks if an address is a ZetaChain bech32 address
 */
export function isZetaChainBech32Address(address: string): boolean {
  if (!config.features.zetachain.isEnabled) {
    return false;
  }

  if (!address.startsWith(`${ ZETA_BECH32_PREFIX }${ BECH_32_SEPARATOR }`)) {
    return false;
  }

  const strippedAddress = address.replace(`${ ZETA_BECH32_PREFIX }${ BECH_32_SEPARATOR }`, '');
  return DATA_PART_REGEXP.test(strippedAddress);
}

/**
 * Converts a ZetaChain bech32 address to EVM hex format
 */
export function fromZetaChainBech32Address(address: string): string {
  if (!isZetaChainBech32Address(address)) {
    return address;
  }

  try {
    const { words, prefix } = bech32.decode(address as `${ string }${ typeof BECH_32_SEPARATOR }${ string }`);

    if (prefix !== ZETA_BECH32_PREFIX) {
      return address;
    }

    const bytes = bech32.fromWords(words);
    return bytesToHex(bytes);
  } catch (error) {
    return address;
  }
}

/**
 * Converts an EVM hex address to ZetaChain bech32 format
 */
export function toZetaChainBech32Address(address: string): string {
  if (!config.features.zetachain.isEnabled) {
    return address;
  }

  try {
    const words = bech32.toWords(hexToBytes(address));
    return bech32.encode(ZETA_BECH32_PREFIX, words);
  } catch (error) {
    return address;
  }
}
