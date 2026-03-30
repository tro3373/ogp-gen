import { describe, it, expect, vi } from 'vitest';
import { parseCli } from '../lib/cli.mjs';

describe('parseCli', () => {
  it('sets default values when only title is provided', () => {
    const result = parseCli(['Hello World']);

    expect(result.title).toBe('Hello World');
    expect(result.output).toBe('out/ogp.png');
    expect(result.subtitle).toBe('');
    expect(result.tags).toEqual([]);
    expect(result.blogName).toBe('');
    expect(result.lightweight).toBe(false);
  });

  it('parses all options correctly', () => {
    const result = parseCli([
      'Test Title',
      'out/test.png',
      '--subtitle',
      'Test Subtitle',
      '--tags',
      'tag1,tag2,tag3',
      '--blog-name',
      'my.blog',
      '--lightweight',
    ]);

    expect(result.title).toBe('Test Title');
    expect(result.output).toBe('out/test.png');
    expect(result.subtitle).toBe('Test Subtitle');
    expect(result.tags).toEqual(['tag1', 'tag2', 'tag3']);
    expect(result.blogName).toBe('my.blog');
    expect(result.lightweight).toBe(true);
  });

  it('trims whitespace from tags', () => {
    const result = parseCli(['title', '--tags', ' a , b , c ']);

    expect(result.tags).toEqual(['a', 'b', 'c']);
  });

  it('calls process.exit when title is empty', () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('process.exit called');
    });
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    expect(() => parseCli([])).toThrow('process.exit called');
    expect(exitSpy).toHaveBeenCalledWith(1);

    exitSpy.mockRestore();
    errorSpy.mockRestore();
    logSpy.mockRestore();
  });
});
