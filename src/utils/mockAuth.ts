// Mock authentication utility for testing
// This will be replaced with actual Auth0 implementation

export const mockUser = {
  id: "1",
  userId: "auth0_user_123",
  name: "John Doe",
  email: "john.doe@example.com",
  role: "user",
};

export const mockLogin = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUser);
    }, 1000);
  });
};

export const mockLogout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(null);
    }, 500);
  });
};
