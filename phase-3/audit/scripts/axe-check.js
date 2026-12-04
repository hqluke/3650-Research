// Loads axe-core and runs the WCAG 2.0/2.1 A and AA rules plus best practices on the current page.
// Also reports how many form fields the "label" rule checked and passed, split into wrapped and for= labels.
async () => {
  if (!window.axe) {
    await new Promise(resolve => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js';
      s.onload = resolve;
      document.head.append(s);
    });
  }
  const result = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] });
  const label = result.passes.find(r => r.id === 'label')?.nodes ?? [];
  const els = label.map(n => document.querySelector(n.target[0]));
  return {
    passes: result.passes.length,
    violations: result.violations.map(v => `${v.id}: ${v.nodes.length}`),
    incomplete: result.incomplete.map(v => `${v.id}: ${v.nodes.length}`),
    labelWrapped: els.filter(e => e?.closest('label') && !e.id).length,
    labelFor: els.filter(e => e?.id && document.querySelector(`label[for="${e.id}"]`)).length,
    labelFail: (result.violations.find(r => r.id === 'label')?.nodes ?? []).length,
  };
}
