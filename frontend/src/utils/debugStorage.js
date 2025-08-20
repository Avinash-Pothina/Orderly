// Debug utility for localStorage/sessionStorage
/*export const debugStorage = () => {
  console.log('=== LOCAL STORAGE DEBUG ===');
  console.log('Local Storage Items:', { ...localStorage });
  console.log('Session Storage Items:', { ...sessionStorage });
  console.log('Cart Items from Storage:', localStorage.getItem('cart'));
  console.log('User Token:', localStorage.getItem('token'));
  console.log('============================');
};

// Utility to clear all storage
export const clearAllStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
  console.log('All storage cleared');
};

// Utility to get storage size
export const getStorageSize = () => {
  let totalSize = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      totalSize += localStorage[key].length + key.length;
    }
  }
  return {
    localStorage: (totalSize / 1024).toFixed(2) + ' KB',
    items: Object.keys(localStorage).length
  };
};
*/







// Debug storage utility
export const debugStorage = () => {
  console.log('🔍 STORAGE DEBUG:');
  console.log('localStorage cart:', localStorage.getItem('cart'));
  console.log('sessionStorage cart:', sessionStorage.getItem('cart'));
  console.log('localStorage token:', localStorage.getItem('token') ? 'Present' : 'Missing');
  console.log('localStorage user:', localStorage.getItem('user'));
  
  // List all storage keys
  console.log('All localStorage keys:', Object.keys(localStorage));
  console.log('All sessionStorage keys:', Object.keys(sessionStorage));
};

// Call this function from browser console: window.debugStorage()
window.debugStorage = debugStorage;