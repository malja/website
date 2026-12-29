import GithubSlugger from 'github-slugger';

/**
 * Hashnode prefixed heading anchors with "heading-" (/webmcp#heading-security).
 * Keeping the prefix keeps existing deep links working.
 */
export const hashnodeHeadingIds = () => {
  const slugger = new GithubSlugger();
  return {
    name: 'hashnode-heading-ids',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        if (typeof node.properties?.id === 'string') return;
        ctx.setProperty(node, 'id', `heading-${slugger.slug(ctx.textContent(node))}`);
      },
    },
  };
};
