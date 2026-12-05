type UserCredentials = {
  username: string;
  password: string;
};

export const users: Record<string, UserCredentials> = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
};