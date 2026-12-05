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
                image: "<?a?>",
                startOffset: 69,
                endOffset: 73,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 69, endOffset: 73 },
        },
        {
          name: "misc",
          children: {
            PROCESSING_INSTRUCTION: [
              {
                image: "<?b?>",
                startOffset: 74,
                endOffset: 78,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 74, endOffset: 78 },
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
            PROCESSING_INSTRUCTION: [
              {
                image:
                  '<?xml-stylesheet\n  type="text/xsl"\n  href="/Content/Glossary/main.xsl"\n?>',
                startOffset: 80,
                endOffset: 152,
                tokenType: "PROCESSING_INSTRUCTION",
              },
            ],
          },
          location: { startOffset: 80, endOffset: 152 },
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
              {
                image: "<",
                startOffset: 154,
                endOffset: 154,
                tokenType: "OPEN",
              },
            ],
            Name: [
              {
                image: "note",
                startOffset: 155,
                endOffset: 158,
                tokenType: "Name",
              },
            ],
            START_CLOSE: [
              {
                image: ">",
                startOffset: 159,
                endOffset: 159,
                tokenType: "CLOSE",
              },
            ],
            content: [
              {
                name: "content",
                children: {
                  chardata: [
                    {
                      name: "chardata",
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
                      name: "chardata",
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
                  ],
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
                location: { startOffset: 160, endOffset: 233 },
              },
            ],
            SLASH_OPEN: [
              {
                image: "</",
                startOffset: 234,
                endOffset: 235,
                tokenType: "SLASH_OPEN",
              },
            ],
            END_NAME: [
              {
                image: "note",
                startOffset: 236,
                endOffset: 239,
                tokenType: "Name",
              },
            ],
            END: [
              {
                image: ">",
                startOffset: 240,
                endOffset: 240,
                tokenType: "CLOSE",
              },
            ],
          },
          location: { startOffset: 154, endOffset: 240 },
        },
      ],
    },
    location: { startOffset: 0, endOffset: 241 },
  },
};
