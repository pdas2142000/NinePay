export const getPdfViewerHtml = (pdfUrl: string): string => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          html, body { width: 100%; height: 100%; overflow: hidden; background-color: #ffffff; }
          iframe { width: 100%; height: 100%; border: none; }
        </style>
      </head>
      <body>
        <iframe id="pdfFrame" src="https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(
          pdfUrl,
        )}#zoom=page-width"></iframe>
        <script>
          const iframe = document.getElementById('pdfFrame');
          iframe.onload = function() {
            try {
              const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
              const style = iframeDoc.createElement('style');
              style.textContent = \`
                #toolbarContainer, #sidebarContainer, .findbar { display: none !important; }
                #mainContainer { left: 0 !important; top: 0 !important; right: 0 !important; bottom: 0 !important; }
                #viewerContainer { top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important; padding: 0 !important; }
                .pdfViewer .page { margin: 0 auto !important; border: none !important; box-shadow: none !important; }
                #outerContainer { background-color: #ffffff !important; }
              \`;
              iframeDoc.head.appendChild(style);
            } catch (e) {
              console.log('Iframe injection error:', e);
            }
          };
        </script>
      </body>
    </html>
  `;
};