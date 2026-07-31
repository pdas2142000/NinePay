export const getPdfViewerHtml = (pdfUrl: string): string => {
    const encodedUrl = encodeURIComponent(pdfUrl);

    return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=3.0, user-scalable=yes" />
        <style>
          * { 
            margin: 0; 
            padding: 0; 
            box-sizing: border-box; 
          }
          /* Hide scrollbars for WebKit browsers (Chrome, Safari, iOS WebView) */
          ::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
          html, body { 
            width: 100%; 
            height: 100%; 
            overflow: hidden !important; 
            background-color: #ffffff; 
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
          .wrapper {
            width: 100%;
            height: 100%;
            overflow: hidden !important;
            position: relative;
          }
          iframe { 
            width: 100%; 
            height: 100%; 
            border: none;
            overflow: hidden !important;
          }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <iframe 
            src="https://docs.google.com/gview?embedded=true&url=${encodedUrl}" 
            frameborder="0"
            scrolling="no">
          </iframe>
        </div>
      </body>
    </html>
  `;
};
