// pages/_document.js

import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          {/* FullCalendar CSS */}
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/@fullcalendar/core/main.css"
          />
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/@fullcalendar/daygrid/main.css"
          />
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/@fullcalendar/timegrid/main.css"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
