export const anonymousSignIn = async () => {
  // Simulate anonymous sign-in for local storage
  return { uid: 'anonymous-user' };
};

export const onAuthStateChange = (callback) => {
  // Always return the anonymous user
  callback({ uid: 'anonymous-user' });
  // Return a function to unsubscribe (no-op for local storage)
  return () => {};
};
