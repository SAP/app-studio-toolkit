module.exports = {
  cst: {
    name: "document",
    children: {
      misc: [
        {
          name: "misc",
          children: {
            PROCESSING_INSTRUCTION: [
              {
                image:
                  '<?xml-stylesheet type="text/xsl" href="/Content/Glossary/main.xsl"?>',
                startOffset: 0,
                endOffset: 67,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 0, endOffset: 67 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 68,
                endOffset: 68,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 68, endOffset: 68 },
        },
        {
          name: "misc",
          children: {
            PROCESSING_INSTRUCTION: [
              {
                image: "<?a?><?b?>",
                startOffset: 69,
                endOffset: 78,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 69, endOffset: 78 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 79,
                endOffset: 79,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 79, endOffset: 79 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 153,
                endOffset: 153,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 153, endOffset: 153 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n    ",
                startOffset: 160,
                endOffset: 164,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 160, endOffset: 164 },
        },
        {
          name: "misc",
          children: {
            PROCESSING_INSTRUCTION: [
              {
                image:
                  '<?xml-stylesheet type="text/xsl" href="/Content/Glossary/main.xsl"?>',
                startOffset: 165,
                endOffset: 232,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 165, endOffset: 232 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 233,
                endOffset: 233,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 233, endOffset: 233 },
        },
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 241,
                endOffset: 241,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 241, endOffset: 241 },
        },
      ],
      element: [
        {
          name: "element",
          children: {
            OPEN: [
              { image: "<", startOffset: 80, endOffset: 80, tokenType: "OPEN" },
            ],
            Name: [
              {
                image: "xml-stylesheet",
                startOffset: 82,
                endOffset: 95,
                tokenType: "Name",
              },
            ],
            attribute: [
              {
                name: "attribute",
                children: {
                  Name: [
                    {
                      image: "type",
                      startOffset: 99,
                      endOffset: 102,
                      tokenType: "Name",
                    },
                  ],
                  EQUALS: [
                    {
                      image: "=",
                      startOffset: 103,
                      endOffset: 103,
                      tokenType: "EQUALS",
                    },
                  ],
                  STRING: [
                    {
                      image: '"text/xsl"',
                      startOffset: 104,
                      endOffset: 113,
                      tokenType: "STRING",
                    },
                  ],
                },
                location: { startOffset: 99, endOffset: 113 },
              },
              {
                name: "attribute",
                children: {
                  Name: [
                    {
                      image: "href",
                      startOffset: 117,
                      endOffset: 120,
                      tokenType: "Name",
                    },
                  ],
                  EQUALS: [
                    {
                      image: "=",
                      startOffset: 121,
                      endOffset: 121,
                      tokenType: "EQUALS",
                    },
                  ],
                  STRING: [
                    {
                      image: '"/Content/Glossary/main.xsl"',
                      startOffset: 122,
                      endOffset: 149,
                      tokenType: "STRING",
                    },
                  ],
                },
                location: { startOffset: 117, endOffset: 149 },
              },
            ],
          },
          location: { startOffset: 80, endOffset: 149 },
          recoveredNode: true,
        },
      ],
    },
    location: { startOffset: 0, endOffset: 241 },
  },
};
