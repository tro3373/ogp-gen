import satori from 'satori';
import { DESIGN } from './design.mjs';

export async function generateCardSvg({ title, subtitle, tags, blogName, titleSize, fonts }) {
  const element = buildCardElement({ title, subtitle, tags, blogName, titleSize });

  const svg = await satori(element, {
    width: DESIGN.card.w,
    height: DESIGN.card.h,
    fonts,
  });

  return svg;
}

function buildCardElement({ title, subtitle, tags, blogName, titleSize }) {
  const hasExtras = Boolean(subtitle) || tags.length > 0 || Boolean(blogName);
  const fontSize = titleSize ?? DESIGN.title.fontSize;

  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: `${DESIGN.card.w}px`,
        height: `${DESIGN.card.h}px`,
        backgroundColor: DESIGN.card_bg,
        border: `${DESIGN.card_border.width}px solid ${DESIGN.card_border.color}`,
        borderRadius: '20px',
        overflow: 'hidden',
        fontFamily: 'Noto Sans JP',
        position: 'relative',
      },
      children: hasExtras
        ? [buildCenteredTitle(title, fontSize), buildExtras({ subtitle, tags, blogName })]
        : [buildCenteredTitle(title, fontSize)],
    },
  };
}

function buildCenteredTitle(title, fontSize) {
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 56px',
        textAlign: 'center',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              fontSize: `${fontSize}px`,
              fontWeight: 800,
              color: DESIGN.title.color,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              wordBreak: 'break-word',
              textAlign: 'center',
              transform: 'skewX(-8deg)',
            },
            children: title,
          },
        },
      ],
    },
  };
}

function buildExtras({ subtitle, tags, blogName }) {
  const children = [];

  if (subtitle) {
    children.push({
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
    });
  }

  if (tags.length > 0) {
    children.push({
      type: 'div',
      props: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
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
    });
  }

  if (blogName) {
    children.push({
      type: 'div',
      props: {
        style: {
          display: 'flex',
          fontSize: '16px',
          fontWeight: 700,
          color: DESIGN.footer.color,
          marginTop: 'auto',
          alignSelf: 'flex-end',
        },
        children: blogName,
      },
    });
  }

  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        padding: '0 48px 32px',
        gap: '12px',
      },
      children,
    },
  };
}
