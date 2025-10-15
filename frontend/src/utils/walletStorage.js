const WALLET_STORAGE_KEY = "connected_wallet_address";

const getLocalStorage = () => {
  if (typeof window === "undefined" || !window.localStorage) {
    return null;
  }
  return window.localStorage;
};

export const getStoredWalletAddress = () => {
  const storage = getLocalStorage();
  if (!storage) return "";
  return storage.getItem(WALLET_STORAGE_KEY) || "";
};

export const setStoredWalletAddress = (address) => {
  const storage = getLocalStorage();
  if (!storage) return;
  if (address) {
    storage.setItem(WALLET_STORAGE_KEY, address);
  } else {
    storage.removeItem(WALLET_STORAGE_KEY);
  }
};

export const clearStoredWalletAddress = () => {
  const storage = getLocalStorage();
  if (!storage) return;
  storage.removeItem(WALLET_STORAGE_KEY);
};

export const dispatchWalletChangeEvent = (address) => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("walletAccountChanged", {
      detail: { account: address || "" },
    })
  );
};

export const addWalletChangeListener = (callback) => {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = (event) => {
    callback(event.detail?.account || "");
  };

  window.addEventListener("walletAccountChanged", handler);

  return () => {
    window.removeEventListener("walletAccountChanged", handler);
  };
};

export const WALLET_EVENTS = {
  ACCOUNT_CHANGED: "walletAccountChanged",
};

export default {
  getStoredWalletAddress,
  setStoredWalletAddress,
  clearStoredWalletAddress,
  dispatchWalletChangeEvent,
  addWalletChangeListener,
  WALLET_EVENTS,
};
