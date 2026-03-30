import satori from 'satori';
import { DESIGN } from './design.mjs';

export async function generateCardSvg({ title, subtitle, tags, blogName, fonts }) {
  const element = buildCardElement({ title, subtitle, tags, blogName });

  const svg = await satori(element, {
    width: DESIGN.card.w,
    height: DESIGN.card.h,
    fonts,
  });

  return svg;
}

function buildCardElement({ title, subtitle, tags, blogName }) {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: `${DESIGN.card.w}px`,
        height: `${DESIGN.card.h}px`,
        backgroundColor: DESIGN.card_bg,
        borderRadius: '24px',
        overflow: 'hidden',
        fontFamily: 'Noto Sans JP',
      },
      children: [
        buildAccentBar(),
        buildContent({ title, subtitle, tags }),
        buildFooter({ blogName }),
      ],
    },
  };
}

function buildAccentBar() {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        width: '100%',
        height: '6px',
        background: `linear-gradient(90deg, ${DESIGN.accent.from}, ${DESIGN.accent.to})`,
      },
    },
  };
}

function buildContent({ title, subtitle, tags }) {
  const children = [buildTitle(title)];

  if (subtitle) {
    children.push(buildSubtitle(subtitle));
  }

  if (tags.length > 0) {
    children.push(buildTags(tags));
  }

  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        padding: '40px 48px',
        justifyContent: 'center',
        gap: '16px',
      },
      children,
    },
  };
}

function buildTitle(title) {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        fontSize: '36px',
        fontWeight: 700,
        color: DESIGN.title.color,
        lineHeight: 1.4,
        wordBreak: 'break-word',
        overflow: 'hidden',
      },
      children: title,
    },
  };
}

function buildSubtitle(subtitle) {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        fontSize: '20px',
        fontWeight: 400,
        color: DESIGN.subtitle.color,
        lineHeight: 1.5,
      },
      children: subtitle,
    },
  };
}

function buildTags(tags) {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '8px',
      },
      children: tags.map((tag) => ({
        type: 'div',
        props: {
          style: {
            display: 'flex',
            backgroundColor: DESIGN.tag.bg,
            color: DESIGN.tag.color,
            fontSize: '14px',
            fontWeight: 400,
            padding: '4px 12px',
            borderRadius: '9999px',
          },
          children: tag,
        },
      })),
    },
  };
}

function buildFooter({ blogName }) {
  const footerText = blogName || '';
  if (!footerText) {
    return {
      type: 'div',
      props: {
        style: { display: 'flex', height: '48px' },
      },
    };
  }

  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        padding: '0 48px 24px',
        justifyContent: 'flex-end',
        alignItems: 'center',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              fontSize: '16px',
              fontWeight: 700,
              color: DESIGN.footer.color,
            },
            children: footerText,
          },
        },
      ],
    },
  };
}
