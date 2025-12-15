/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transform: {
    '^.+\\.[tj]sx?$': '@swc/jest',
  },
  transformIgnorePatterns: [
    "node_modules/(?!(msw|until-async)/)"
  ],
};