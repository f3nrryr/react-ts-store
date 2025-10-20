import '@testing-library/jest-dom';

// Глобальные моки
global.fetch = jest.fn();

// Исправляем предупреждение об act
jest.mock('react-dom/test-utils', () => ({
  ...jest.requireActual('react'),
  act: jest.requireActual('react').act,
}));