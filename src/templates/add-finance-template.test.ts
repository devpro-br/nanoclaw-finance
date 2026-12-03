/**
 * Guards the add-finance template against core drift: it is read by the real
 * template parser and its task by the real scheduler preparation, exactly as
 * `ncl groups create --template financas` would.
 */
import path from 'path';
import { describe, expect, it } from 'vitest';

import { parseTemplate } from './parse.js';
import { prepareTemplateTasks } from './tasks.js';

const TEMPLATE_DIR = path.resolve(process.cwd(), '.claude/skills/add-finance/template');

describe('add-finance template', () => {
  it('parses with the core template parser without skipped components', () => {
    const tpl = parseTemplate(TEMPLATE_DIR);
    expect(tpl.name).toBe('financas');
    expect(tpl.agentName).toBe('Serverino');
    expect(tpl.instructions).toContain('/workspace/extra/financas');
    expect(tpl.skills.map((s) => s.name)).toContain('financas');
    expect(tpl.report).toEqual([]);
  });

  it('has a weekly report task the scheduler accepts', () => {
    const tpl = parseTemplate(TEMPLATE_DIR);
    expect(tpl.tasks.map((t) => t.name)).toEqual(['relatorio-semanal']);
    expect(() => prepareTemplateTasks(tpl.tasks, 'America/Sao_Paulo')).not.toThrow();
  });
});
