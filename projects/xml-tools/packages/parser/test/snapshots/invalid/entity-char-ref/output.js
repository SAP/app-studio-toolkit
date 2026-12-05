module.exports = {
  cst: {
    name: "document",
    children: {
      element: [
        {
          name: "element",
          children: {
            OPEN: [
              { image: "<", startOffset: 0, endOffset: 0, tokenType: "OPEN" },
            ],
            Name: [
              {
                image: "note",
                startOffset: 1,
                endOffset: 4,
                tokenType: "Name",
              },
            ],
            START_CLOSE: [
              { image: ">", startOffset: 5, endOffset: 5, tokenType: "CLOSE" },
            ],
            content: [
              {
                name: "content",
                children: {
                  chardata: [
                    {
                      name: "chardata",
                      children: {
                        TEXT: [
                          {
                            image: "#x1zxy",
                            startOffset: 7,
                            endOffset: 12,
                            tokenType: "TEXT",
                          },
                        ],
                      },
                      location: { startOffset: 7, endOffset: 12 },
                    },
                  ],
                },
                location: { startOffset: 7, endOffset: 12 },
              },
            ],
            SLASH_OPEN: [
              {
                image: "</",
                startOffset: 13,
                endOffset: 14,
                tokenType: "SLASH_OPEN",
              },
            ],
            END_NAME: [
              {
                image: "note",
                startOffset: 15,
                endOffset: 18,
                tokenType: "Name",
              },
            ],
            END: [
              {
                image: ">",
                startOffset: 19,
                endOffset: 19,
                tokenType: "CLOSE",
              },
            ],
          },
          location: { startOffset: 0, endOffset: 19 },
        },
      ],
      misc: [
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 20,
                endOffset: 20,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 20, endOffset: 20 },
        },
      ],
    },
    location: { startOffset: 0, endOffset: 20 },
  },
};
