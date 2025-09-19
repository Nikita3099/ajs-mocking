import fetchData from '../src/http';
import { getLevel } from '../src/index';

jest.mock('../src/http');

describe('getLevel', () => {
  test('returns level if status ok', () => {
    fetchData.mockReturnValue({ status: 'ok', level: 42 });
    expect(getLevel(1)).toBe('Ваш текущий уровень: 42');
  });

  test('returns unavailable if status not ok', () => {
    fetchData.mockReturnValue({ status: 'error' });
    expect(getLevel(2)).toBe('Информация об уровне временно недоступна');
  });
});
